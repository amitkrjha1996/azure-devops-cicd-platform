#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/../apps/node-api"
npm ci
npm test
npm run build
