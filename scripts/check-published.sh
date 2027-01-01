#!/usr/bin/env bash
set -euo pipefail
readonly SITE=https://dqmj1.wiki SECURITY=https://security.dqmj1.wiki
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
work=$(mktemp -d)
trap 'gpgconf --kill all; rm -rf "${work:?}"' EXIT
export GNUPGHOME="$work/keys"
mkdir -m 0700 "$GNUPGHOME"

fetch() {
  curl --fail --silent --show-error --proto '=https' --retry 3 --max-time 30 "$@"
}

code() {
  curl --silent --show-error --retry 3 --max-time 30 --output /dev/null --write-out '%{http_code}' "$1" || true
}

compare() {
  fetch "$1" -o "$work/file"
  cmp "$work/file" "$2"
  echo "$1 matches"
}

node "$root/src/build.ts" --source "$SITE/progress.json"
key=$(cd "$root/public" && find .well-known/openpgpkey/hu -type f)
mapfile -t images < <(cd "$root/dist" && find share -type f)
[ "${#images[@]}" -gt 0 ]
for file in .well-known/security.txt "$key" robots.txt sitemap.xml favicon.ico icon.png cover.webp viewer.mp4 viewer.webp progress.json "${images[@]}"; do
  compare "$SITE/$file" "$root/dist/$file"
done
compare "$SECURITY/.well-known/security.txt" "$root/public/.well-known/security.txt"
fetch "$SECURITY/security.asc" | gpg --dearmor > "$work/key"
cmp "$work/key" "$root/public/$key"
echo "the directory holds the key of $SECURITY"
gpg --batch --quiet --auto-key-locate clear,nodefault,wkd --locate-keys security@dqmj1.wiki > /dev/null
echo "a mail program finds the key of security@dqmj1.wiki"

mapfile -t addresses < <(grep --only-matching '<loc>[^<]*' "$root/dist/sitemap.xml" | sed 's/^<loc>//')
[ "${#addresses[@]}" -gt 0 ]
for address in "${addresses[@]}"; do
  page="$root/dist${address#"$SITE"}index.html"
  fetch "$address" --dump-header "$work/answers" -o "$work/page"
  awk '/^HTTP\// { last = "" } { last = last $0 "\n" } END { printf "%s", last }' "$work/answers" > "$work/headers"
  cmp "$work/page" "$page"
  for header in "strict-transport-security: max-age=" "x-content-type-options: nosniff" "content-security-policy: frame-ancestors 'none'"; do
    grep --quiet --ignore-case --fixed-strings "$header" "$work/headers" || { echo "$address has no header $header" >&2 && exit 1; }
  done
  echo "$address is the page of the repository, with its headers"
  grep --only-matching --extended-regexp '<a [^>]*href="https://[^"]+' "$page" | sed 's/.*href="//' >> "$work/links"
done
answer=$(code "$SITE/absent")
[ "$answer" = 404 ] || { echo "an absent address answers $answer" >&2 && exit 1; }
echo "an absent address answers 404"

for address in http://dqmj1.wiki/ https://www.dqmj1.wiki/ http://www.dqmj1.wiki/; do
  target=$(curl --silent --show-error --location --retry 3 --max-time 30 --output /dev/null --write-out '%{url_effective}' "$address")
  [ "$target" = "$SITE/" ] || { echo "$address leads to $target" >&2 && exit 1; }
  echo "$address leads to $SITE/"
done

while read -r link; do
  answer=$(code "$link")
  if [ "$answer" -lt 200 ] || [ "$answer" -ge 400 ]; then
    echo "$link answers $answer" >&2
    exit 1
  fi
done < <(sort -u "$work/links")
echo "every link answers"
