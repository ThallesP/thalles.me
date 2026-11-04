#!/usr/bin/env bash
# Builds the committed tree, pushes the image to the home registry, redeploys it on Keel
# and purges Cloudflare's cache so the edge drops files the new build changed.
# Needs docker with BuildKit, apps/web/.env, the keel CLI logged in to the home install,
# and the cf CLI logged in as the thallesp profile.
set -euo pipefail
cd "$(dirname "$0")/.."

image=registry.thalles.me/thalles-me
sha=$(git rev-parse --short HEAD)

git archive HEAD | docker build - \
	--secret id=env,src=apps/web/.env \
	--label "org.opencontainers.image.revision=$sha" \
	--tag "$image:$sha" \
	--tag "$image:latest"
docker push "$image:$sha"
docker push "$image:latest"
keel redeploy web
cf --profile thallesp -z thalles.me cache purge --body '{"purge_everything":true}' --force
