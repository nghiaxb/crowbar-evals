#!/usr/bin/env bash
set -eu
d="$(dirname "$0")"
cp -R "$d/files/." .
git init -q && git symbolic-ref HEAD refs/heads/main && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -q -m "base"
cp -R "$d/fix1/." . && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -q -m "fix: discount applied twice when the page asks for the total twice"
cp -R "$d/fix2/." . && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -q -m "fix: item added after the first total got no discount"
cp -R "$d/red/." . && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -q -m "test: coupon change and removal (red)"
