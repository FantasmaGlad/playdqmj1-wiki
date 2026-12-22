#!/usr/bin/env bash
set -euo pipefail
minimum_days=${1:-1}
readonly FINGERPRINT=EE53031A96ACF37A4650666EE5E2E368F2A1F706
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
well_known="$root/public/.well-known"
GNUPGHOME=$(mktemp -d)
export GNUPGHOME
trap 'gpgconf --kill all; rm -rf "${GNUPGHOME:?}"' EXIT

require_time_left() {
  local name=$1 until=$2 left
  left=$(((until - $(date +%s)) / 86400))
  echo "$name: $left days left"
  if [ "$left" -lt "$minimum_days" ]; then
    echo "$name: less than $minimum_days days left" >&2
    exit 1
  fi
}

key=$(find "$well_known/openpgpkey/hu" -type f)
listing=$(gpg --batch --quiet --show-keys --with-colons "$key")
if [ "$(awk -F: '$1 == "fpr" { print $10; exit }' <<<"$listing")" != "$FINGERPRINT" ]; then
  echo "the key of the directory has an unexpected fingerprint" >&2
  exit 1
fi
while read -r until; do
  require_time_left "key of the directory" "$until"
done < <(awk -F: '$1 == "pub" || $1 == "sub" { print $7 }' <<<"$listing")

gpg --batch --quiet --import "$key"
status=$(gpg --batch --status-fd 1 --verify "$well_known/security.txt" 2>/dev/null)
grep -q "^\[GNUPG:\] VALIDSIG $FINGERPRINT " <<<"$status"
expires=$(sed -n 's/^Expires: //p' "$well_known/security.txt")
require_time_left security.txt "$(date --date="$expires" +%s)"
