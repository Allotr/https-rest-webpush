#!/bin/bash
docker tag https-rest-webpush rafaelpernil/https-rest-webpush
docker buildx build --push --platform linux/arm64,linux/amd64  --tag rafaelpernil/https-rest-webpush .

