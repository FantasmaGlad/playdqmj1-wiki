#!/usr/bin/env bash
set -euo pipefail
readonly SITE=https://dqmj1.wiki
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "${work:?}"' EXIT
export GNUPGHOME="$work/keys"
mkdir -m 0700 "$GNUPGHOME"

fetch() {
  curl --fail --silent --show-error --proto '=https' --retry 3 --max-time 30 "$@"
}

code() {
  curl --silent --max-time 30 --output /dev/null --write-out '%{http_code}' "$1"
}

for file in .well-known/security.txt "$(cd "$root/public" && find .well-known/openpgpkey/hu -type f)"; do
  fetch "$SITE/$file" -o "$work/file"
  cmp "$work/file" "$root/public/$file"
  echo "$SITE/$file matches"
done
gpg --batch --quiet --auto-key-locate clear,nodefault,wkd --locate-keys security@dqmj1.wiki > /dev/null
echo "a mail program finds the key of security@dqmj1.wiki"

mapfile -t addresses < <(fetch "$SITE/sitemap.xml" | grep --only-matching '<loc>[^<]*' | sed 's/^<loc>//')
[ "${#addresses[@]}" -gt 0 ]
for address in "${addresses[@]}"; do
  fetch "$address" --dump-header "$work/headers" -o "$work/page"
  grep --quiet --fixed-strings "<link rel=\"canonical\" href=\"$address\">" "$work/page"
  for header in "strict-transport-security: max-age=" "x-content-type-options: nosniff" "content-security-policy: frame-ancestors 'none'"; do
    grep --quiet --ignore-case --fixed-strings "$header" "$work/headers" || { echo "$address has no header $header" >&2 && exit 1; }
  done
  echo "$address answers under its own name with its headers"
  grep --only-matching --extended-regexp '<a [^>]*href="https://[^"]+' "$work/page" | sed 's/.*href="//' >> "$work/links"
done
[ "$(code "$SITE/absent")" = 404 ]
echo "an absent address answers 404"

for address in http://dqmj1.wiki/ https://www.dqmj1.wiki/ http://www.dqmj1.wiki/; do
  target=$(curl --silent --show-error --location --max-time 30 --output /dev/null --write-out '%{url_effective}' "$address")
  [ "$target" = "$SITE/" ] || { echo "$address leads to $target" >&2 && exit 1; }
  echo "$address leads to $SITE/"
done

while read -r link; do
  answer=$(code "$link")
  [ "$answer" -lt 400 ] || { echo "$link answers $answer" >&2 && exit 1; }
done < <(sort -u "$work/links")
echo "every link answers"
