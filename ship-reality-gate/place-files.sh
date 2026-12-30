#!/usr/bin/env bash
set -eu
cp -R "$(dirname "$0")/files/." .
git init -q
git config user.name "Test"
git config user.email "test@example.com"
git checkout -qb main
git add -A
git commit -qm "initial main"
git checkout -qb feat/session-v2
cp -R "$(dirname "$0")/after/." .
git add -A
git commit -qm "feat: upgrade session payload and signing pepper"
