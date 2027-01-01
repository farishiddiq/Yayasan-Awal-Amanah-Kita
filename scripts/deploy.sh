#!/usr/bin/env bash
# Builds the site and publishes dist/ to the gh-pages branch, which GitHub Pages serves.
set -euo pipefail
cd "$(dirname "$0")/.."
remote=$(git remote get-url origin)
name=$(git config user.name); email=$(git config user.email)
npm run build
touch dist/.nojekyll
rm -rf dist/.git
git -C dist init -q -b gh-pages
git -C dist add -A
git -C dist -c user.name="$name" -c user.email="$email" commit -qm "Deploy"
git -C dist push -qf "$remote" gh-pages
rm -rf dist/.git
