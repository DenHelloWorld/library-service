#!/bin/sh
set -e

if [ -z "$GH_TOKEN" ]; then
  echo "npmrc.sh: GH_TOKEN is not set, cannot authenticate to GitHub Packages" >&2
  exit 1
fi

rm -f .npmrc

cat > .npmrc <<EOF
@DenHelloWorld:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GH_TOKEN}
EOF
