#!/usr/bin/env sh
set -eu

verifier=$(cd "$(dirname "$0")" && pwd)/verify-release-apk.sh
fixtures=$(mktemp -d "${TMPDIR:-${PWD}}/verify-release-apk.XXXXXXXX")
trap 'rm -rf "$fixtures"' EXIT

printf '%s\n' '#!/bin/sh' 'set -eu' \
  '[ "$#" -eq 3 ] && [ "$1" = dump ] && [ "$2" = badging ] && [ -f "$3" ]' \
  'printf "%s\n" "$TEST_BADGING"' > "$fixtures/aapt2"
printf '%s\n' '#!/bin/sh' 'set -eu' \
  '[ "$#" -eq 3 ] && [ "$1" = verify ] && [ "$2" = --print-certs ] && [ -f "$3" ]' \
  '[ "${TEST_SIGNATURE_EXIT:-0}" -eq 0 ] || exit "$TEST_SIGNATURE_EXIT"' \
  'printf "%s\n" "$TEST_CERTS"' > "$fixtures/apksigner"
chmod +x "$fixtures/aapt2" "$fixtures/apksigner"
export PATH="$fixtures:$PATH"

apk="$fixtures/fixture release.apk"
printf 'synthetic APK bytes\n' > "$apk"
pin=0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
matching="Signer #1 certificate SHA-256 digest: $pin"
other='Signer #1 certificate SHA-256 digest: 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdee'
arm64="native-code: 'arm64-v8a'"
export TEST_CERTS="$matching" TEST_BADGING="$arm64"
export AWAI_RELEASE_CERT_SHA256=0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF

"$verifier" arm64-v8a "$apk" > "$fixtures/stdout"
grep -Eq '^[[:xdigit:]]{64} ' "$fixtures/stdout"
grep -Fx 'bytes: 20' "$fixtures/stdout" >/dev/null
grep -Fx 'abi: arm64-v8a' "$fixtures/stdout" >/dev/null
grep -Fx 'debuggable: no' "$fixtures/stdout" >/dev/null
grep -Fx "signing certificate SHA-256: $pin" "$fixtures/stdout" >/dev/null
printf 'PASS valid ABI, non-debuggable, matching certificate\n'

reject() {
  name=$1
  expected=$2
  shift 2
  if env "$@" "$verifier" arm64-v8a "$apk" > "$fixtures/stdout" 2> "$fixtures/stderr"; then
    printf 'FAIL %s: verifier succeeded\n' "$name" >&2
    exit 1
  fi
  test ! -s "$fixtures/stdout"
  grep -F "$expected" "$fixtures/stderr" >/dev/null
  printf 'PASS %s\n' "$name"
}

reject 'debug APK' 'APK is debuggable' "TEST_BADGING=$arm64
application-debuggable"
reject 'wrong certificate' 'does not match' "TEST_CERTS=$other"
reject 'wrong ABI' 'exactly arm64-v8a' "TEST_BADGING=native-code: 'x86_64'"
reject 'multiple ABIs' 'exactly arm64-v8a' "TEST_BADGING=$arm64 'x86_64'"
reject 'missing pin' 'independently approved source' 'AWAI_RELEASE_CERT_SHA256='
reject 'malformed pin' '64 hexadecimal digits' 'AWAI_RELEASE_CERT_SHA256=bad'
reject 'invalid signature' 'signature verification failed' 'TEST_SIGNATURE_EXIT=1'
reject 'multiple signers' 'exactly one signer' "TEST_CERTS=$matching
Signer #2 certificate SHA-256 digest: $pin"
