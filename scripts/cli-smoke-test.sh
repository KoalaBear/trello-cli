#!/usr/bin/env bash
# Drives every curated CLI command against a real Trello sandbox board and
# cleans up after itself. Loads creds from ~/.trello-cli-test.env.
#
# Pass/fail is asserted with `assert` calls; on any failure the script
# exits non-zero. Created entities are tracked and torn down in a trap so
# we never leak resources on the sandbox.

set -u
set -o pipefail

ENV_FILE="${TRELLO_CLI_TEST_ENV:-$HOME/.trello-cli-test.env}"
if [[ ! -f "$ENV_FILE" ]]; then
  echo "missing $ENV_FILE — cannot run smoke test" >&2
  exit 1
fi
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

export TRELLO_API_KEY="$TRELLO_TEST_KEY"
export TRELLO_API_TOKEN="$TRELLO_TEST_TOKEN"
BOARD_ID="${TRELLO_TEST_BOARD_FULL_ID:-$TRELLO_TEST_BOARD_ID}"

# Use the freshly built binary.
TRELLO="node $(cd "$(dirname "$0")/.." && pwd)/dist/cli/bin.js"

PASS=0
FAIL=0
declare -a CREATED_LISTS=()
declare -a CREATED_CARDS=()
declare -a CREATED_LABELS=()
declare -a CREATED_CHECKLISTS=()

red()    { printf "\033[31m%s\033[0m" "$*"; }
green()  { printf "\033[32m%s\033[0m" "$*"; }
yellow() { printf "\033[33m%s\033[0m" "$*"; }

step() {
  printf "\n%s %s\n" "$(yellow "▶")" "$*"
}

assert_zero() {
  local label="$1"
  local rc="$2"
  if [[ $rc -eq 0 ]]; then
    PASS=$((PASS+1))
    printf "  %s %s\n" "$(green ok)" "$label"
  else
    FAIL=$((FAIL+1))
    printf "  %s %s (exit %d)\n" "$(red "FAIL")" "$label" "$rc"
  fi
}

cleanup() {
  step "cleanup"
  for id in "${CREATED_CARDS[@]:-}"; do
    [[ -n "$id" ]] && $TRELLO card delete "$id" >/dev/null 2>&1 || true
  done
  for id in "${CREATED_CHECKLISTS[@]:-}"; do
    [[ -n "$id" ]] && $TRELLO checklist delete "$id" >/dev/null 2>&1 || true
  done
  for id in "${CREATED_LABELS[@]:-}"; do
    [[ -n "$id" ]] && $TRELLO label delete "$id" >/dev/null 2>&1 || true
  done
  for id in "${CREATED_LISTS[@]:-}"; do
    [[ -n "$id" ]] && $TRELLO list archive "$id" >/dev/null 2>&1 || true
  done
}
trap cleanup EXIT

TAG="cli-smoke-$(date +%s)"

# ---------------- read-only commands ----------------
step "Read-only commands"

$TRELLO --version >/dev/null;                                                    assert_zero "trello --version" $?
$TRELLO --help >/dev/null;                                                       assert_zero "trello --help" $?
$TRELLO config path >/dev/null;                                                  assert_zero "trello config path" $?
$TRELLO member me --json >/dev/null;                                             assert_zero "trello member me --json" $?
$TRELLO board list --json >/dev/null;                                            assert_zero "trello board list --json" $?
$TRELLO board get "$BOARD_ID" --json >/dev/null;                                 assert_zero "trello board get" $?
$TRELLO board lists "$BOARD_ID" --json >/dev/null;                               assert_zero "trello board lists" $?
$TRELLO board cards "$BOARD_ID" --json >/dev/null;                               assert_zero "trello board cards" $?
$TRELLO board members "$BOARD_ID" --json >/dev/null;                             assert_zero "trello board members" $?
$TRELLO board labels "$BOARD_ID" --json >/dev/null;                              assert_zero "trello board labels" $?
$TRELLO member boards me --json >/dev/null;                                      assert_zero "trello member boards me" $?
$TRELLO member cards me --json >/dev/null;                                       assert_zero "trello member cards me" $?
$TRELLO member organizations me --json >/dev/null;                               assert_zero "trello member organizations me" $?
$TRELLO member notifications --json >/dev/null;                                  assert_zero "trello member notifications" $?
$TRELLO org list --json >/dev/null;                                              assert_zero "trello org list" $?
$TRELLO label list "$BOARD_ID" --json >/dev/null;                                assert_zero "trello label list" $?
$TRELLO webhook list --json >/dev/null;                                          assert_zero "trello webhook list" $?
$TRELLO search hello --json >/dev/null;                                          assert_zero "trello search hello" $?
$TRELLO search-members koala --json >/dev/null;                                  assert_zero "trello search-members koala" $?
$TRELLO api GET /members/me --json >/dev/null;                                   assert_zero "trello api GET /members/me" $?
$TRELLO api GET /boards/$BOARD_ID -q fields=name,url --json >/dev/null;          assert_zero "trello api GET /boards/<id> with -q" $?
$TRELLO --csv board list >/dev/null;                                             assert_zero "trello --csv board list" $?
$TRELLO --fields id,name board list >/dev/null;                                  assert_zero "trello --fields id,name board list" $?

# ---------------- write commands ----------------
step "Write commands (creating sandbox entities)"

LIST_OUT=$($TRELLO list create "$TAG list1" --board "$BOARD_ID" --json)
LIST1_ID=$(echo "$LIST_OUT" | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')
[[ -n "$LIST1_ID" ]] && CREATED_LISTS+=("$LIST1_ID");                            assert_zero "list create -> $LIST1_ID" $?

LIST_OUT=$($TRELLO list create "$TAG list2" --board "$BOARD_ID" --json)
LIST2_ID=$(echo "$LIST_OUT" | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')
[[ -n "$LIST2_ID" ]] && CREATED_LISTS+=("$LIST2_ID");                            assert_zero "list create -> $LIST2_ID" $?

$TRELLO list get "$LIST1_ID" --json >/dev/null;                                  assert_zero "list get" $?
$TRELLO list update "$LIST1_ID" --name "$TAG renamed" --json >/dev/null;         assert_zero "list update" $?

CARD_OUT=$($TRELLO card create "$TAG card1" --list "$LIST1_ID" --desc "smoke" --json)
CARD_ID=$(echo "$CARD_OUT" | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')
[[ -n "$CARD_ID" ]] && CREATED_CARDS+=("$CARD_ID");                              assert_zero "card create -> $CARD_ID" $?

$TRELLO card get "$CARD_ID" --json >/dev/null;                                   assert_zero "card get" $?
$TRELLO card update "$CARD_ID" --name "$TAG renamed-card" --json >/dev/null;     assert_zero "card update" $?
$TRELLO card move   "$CARD_ID" --list "$LIST2_ID" --json >/dev/null;             assert_zero "card move" $?
$TRELLO card comment "$CARD_ID" "$TAG comment text" --json >/dev/null;           assert_zero "card comment" $?
$TRELLO card actions "$CARD_ID" --limit 5 --json >/dev/null;                     assert_zero "card actions" $?
$TRELLO card archive "$CARD_ID" --json >/dev/null;                               assert_zero "card archive" $?
$TRELLO card reopen  "$CARD_ID" --json >/dev/null;                               assert_zero "card reopen" $?

LABEL_OUT=$($TRELLO label create "$TAG label" --board "$BOARD_ID" --color green --json)
LABEL_ID=$(echo "$LABEL_OUT" | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')
[[ -n "$LABEL_ID" ]] && CREATED_LABELS+=("$LABEL_ID");                           assert_zero "label create -> $LABEL_ID" $?

$TRELLO label get "$LABEL_ID" --json >/dev/null;                                 assert_zero "label get" $?
$TRELLO label update "$LABEL_ID" --name "$TAG label-renamed" --json >/dev/null;  assert_zero "label update" $?
$TRELLO card add-label "$CARD_ID" "$LABEL_ID" --json >/dev/null;                 assert_zero "card add-label" $?
$TRELLO card remove-label "$CARD_ID" "$LABEL_ID" --json >/dev/null;              assert_zero "card remove-label" $?

CL_OUT=$($TRELLO checklist create "$TAG checklist" --card "$CARD_ID" --json)
CL_ID=$(echo "$CL_OUT" | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')
[[ -n "$CL_ID" ]] && CREATED_CHECKLISTS+=("$CL_ID");                             assert_zero "checklist create -> $CL_ID" $?

$TRELLO checklist get "$CL_ID" --json >/dev/null;                                assert_zero "checklist get" $?
ITEM_OUT=$($TRELLO checklist add-item "$CL_ID" "$TAG item-1" --json)
ITEM_ID=$(echo "$ITEM_OUT" | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])');                                        assert_zero "checklist add-item -> $ITEM_ID" $?
$TRELLO checklist items "$CL_ID" --json >/dev/null;                              assert_zero "checklist items" $?
$TRELLO checklist check "$CARD_ID" "$ITEM_ID" --state complete --json >/dev/null; assert_zero "checklist check" $?
$TRELLO checklist remove-item "$CL_ID" "$ITEM_ID" --json >/dev/null;             assert_zero "checklist remove-item" $?

$TRELLO list cards "$LIST2_ID" --json >/dev/null;                                assert_zero "list cards" $?

# Member self-add to card (no-op if already a member, but exercises the verb).
ME_ID=$($TRELLO member me --json | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')
$TRELLO card add-member "$CARD_ID" "$ME_ID" --json >/dev/null 2>&1 || true       # may fail if already member; not asserted
$TRELLO card remove-member "$CARD_ID" "$ME_ID" --json >/dev/null 2>&1 || true

$TRELLO card delete "$CARD_ID" >/dev/null;                                       assert_zero "card delete" $?
CREATED_CARDS=("${CREATED_CARDS[@]/$CARD_ID/}")

# ---------------- composite commands ----------------
step "Composite (multi-call) commands"

$TRELLO me --json >/dev/null;                                                    assert_zero "trello me" $?
$TRELLO board-summary "$BOARD_ID" --json >/dev/null;                             assert_zero "trello board-summary" $?

# pick the first open list on the sandbox board to drive card-quick
DEST_LIST_NAME=$($TRELLO board lists "$BOARD_ID" --json | python3 -c 'import sys,json; d=json.load(sys.stdin); print(next(l["name"] for l in d if not l["closed"]))')
QUICK_OUT=$($TRELLO card-quick "$TAG quick" --board "$BOARD_ID" --list "$DEST_LIST_NAME" --json)
QUICK_ID=$(echo "$QUICK_OUT" | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')
[[ -n "$QUICK_ID" ]] && CREATED_CARDS+=("$QUICK_ID");                            assert_zero "card-quick (resolves names → ids)" $?

$TRELLO where-is "$QUICK_ID" --json >/dev/null;                                  assert_zero "where-is by id" $?
$TRELLO card-resolve "$QUICK_ID" --json >/dev/null;                              assert_zero "card-resolve by id" $?

# board-copy is expensive and creates clutter, so skip mutation but assert help works
$TRELLO board-copy --help >/dev/null;                                            assert_zero "board-copy --help" $?
$TRELLO card-find --help >/dev/null;                                             assert_zero "card-find --help" $?

$TRELLO card delete "$QUICK_ID" >/dev/null;                                      assert_zero "cleanup card-quick card" $?
CREATED_CARDS=("${CREATED_CARDS[@]/$QUICK_ID/}")

# ---------------- summary ----------------
echo
echo "──────────────────────────────────────"
printf "%s\n" "$(green "passed: $PASS")  $(red "failed: $FAIL")"
echo "──────────────────────────────────────"

[[ $FAIL -eq 0 ]]
