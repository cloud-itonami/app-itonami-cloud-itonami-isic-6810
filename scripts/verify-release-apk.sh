#!/usr/bin/env sh
set -eu
export LC_ALL=C

fail() {
  printf 'verify-release-apk: %s\n' "$1" >&2
  exit 1
}

[ "$#" -eq 2 ] || fail 'usage: verify-release-apk.sh <abi> <apk-path>'
abi=$1
case "$abi" in
  arm64-v8a|armeabi-v7a|x86|x86_64) ;;
  *) fail "unsupported Android ABI: $abi" ;;
esac

pin=${AWAI_RELEASE_CERT_SHA256:-}
[ -n "$pin" ] || fail 'AWAI_RELEASE_CERT_SHA256 is required from an independently approved source'
case "$pin" in
  *[!0-9A-Fa-f]*) fail 'AWAI_RELEASE_CERT_SHA256 must contain 64 hexadecimal digits' ;;
esac
[ "${#pin}" -eq 64 ] || fail 'AWAI_RELEASE_CERT_SHA256 must contain 64 hexadecimal digits'
pin=$(printf '%s' "$pin" | tr 'A-F' 'a-f')

# Pass an absolute path so an APK name cannot be interpreted as a tool option.
case "$2" in
  /*) apk=$2 ;;
  *) apk=$PWD/$2 ;;
esac
[ -f "$apk" ] || fail "APK file not found: $apk"

badging=$(aapt2 dump badging "$apk") || fail 'aapt2 could not read APK badging'
if printf '%s\n' "$badging" | grep -q '^application-debuggable'; then
  fail 'APK is debuggable'
fi
printf '%s\n' "$badging" | awk -v abi="$abi" '
  /^native-code:/ {
    count++
    matches = NF == 2 && $2 == sprintf("%c%s%c", 39, abi, 39)
  }
  END { exit !(count == 1 && matches) }
' || fail "APK must contain native code for exactly $abi"

certs=$(apksigner verify --print-certs "$apk") || fail 'APK signature verification failed'
digest=$(printf '%s\n' "$certs" | awk '
  /^Signer #[0-9]+ certificate SHA-256 digest:/ {
    count++
    if ($2 == "#1" && NF == 6) digest = tolower($6)
  }
  END {
    if (count != 1 || length(digest) != 64 || digest ~ /[^0-9a-f]/) exit 1
    print digest
  }
') || fail 'APK must have exactly one signer with a SHA-256 certificate digest'
[ "$digest" = "$pin" ] || fail 'APK signing certificate SHA-256 does not match the approved fingerprint'

bytes=$(wc -c < "$apk" | tr -d '[:space:]')
if command -v sha256sum >/dev/null 2>&1; then
  sha256sum "$apk"
else
  shasum -a 256 "$apk"
fi
printf 'bytes: %s\napk: %s\nabi: %s\ndebuggable: no\nsigning certificate SHA-256: %s\n' \
  "$bytes" "$apk" "$abi" "$digest"
