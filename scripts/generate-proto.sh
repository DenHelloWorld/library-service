#!/bin/bash
set -e

PLUGIN="$(npm root)/.bin/protoc-gen-ts_proto"
if [ "$OS" = "Windows_NT" ]; then
  PLUGIN="${PLUGIN}.cmd"
fi

shopt -s globstar

mkdir -p src/generated

WKT_INCLUDE=""
if [ -d /usr/include/google/protobuf ]; then
  WKT_INCLUDE="-I=/usr/include"
fi

protoc \
  --plugin="$PLUGIN" \
  --ts_proto_out=src/generated \
  --ts_proto_opt=outputServices=grpc-js \
  --ts_proto_opt=esModuleInterop=true \
  -I=src/ \
  $WKT_INCLUDE \
  src/proto/**/*.proto
