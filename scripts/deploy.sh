#!/usr/bin/env bash
# Builds the committed tree, pushes the image to the home registry and redeploys it on Keel.
# Needs docker with BuildKit, apps/web/.env, and the keel CLI logged in to the home install.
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
