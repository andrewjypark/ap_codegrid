#!/bin/sh
# Deploy one or more ap_codegrid zones to Vercel from your machine.
#
# Git pushes do NOT deploy anything (deploy-on-push is turned off for every
# ap-codegrid* Vercel project, because Vercel's Hobby plan counts each push as
# a deployment for every project in the repo, and with ~60 projects a single
# push would hit the 100-deployments/day cap). Run this after pushing instead.
#
# Usage (from the repo root):
#   npm run deploy -- <slug>             # deploys <slug>/mine and <slug>/cg_example
#   npm run deploy -- <slug> mine        # just one zone (mine | cg_example)
#   npm run deploy -- site               # the homepage (needed after site/ changes)
#
# Each zone folder needs its local .vercel/project.json (created by
# `vercel link`; gitignored). Deploys run from the repo root so Vercel's
# Root Directory setting picks the right subfolder.
set -e
cd "$(dirname "$0")/.."
SLUG=$1; ONLY=$2
[ -n "$SLUG" ] || { echo "usage: npm run deploy -- <slug> [mine|cg_example] | site"; exit 1; }

deploy () {
  J="$1/.vercel/project.json"
  [ -f "$J" ] || { echo "missing $J - run 'vercel link' in $1 first"; exit 1; }
  ORG=$(node -e "console.log(require('./$J').orgId)")
  PID=$(node -e "console.log(require('./$J').projectId)")
  echo "=== deploying $1"
  VERCEL_ORG_ID=$ORG VERCEL_PROJECT_ID=$PID vercel --prod --yes
}

if [ "$SLUG" = site ]; then deploy site; exit 0; fi
for Z in mine cg_example; do
  if [ -z "$ONLY" ] || [ "$ONLY" = "$Z" ]; then deploy "tutorials/$SLUG/$Z"; fi
done
