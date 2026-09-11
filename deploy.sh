#!/usr/bin/env bash
set -euo pipefail

cd /root/jfrontend_new

git fetch --all
git reset --hard origin/main

docker compose build
docker compose down
docker compose up -d

docker image prune -f