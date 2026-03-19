#!/bin/bash
docker build -t https-rest-webpush .
docker tag https-rest-webpush rafaelpernil/https-rest-webpush:latest
docker push rafaelpernil/https-rest-webpush:latest

kubectl apply -f ./artifacts/deployment.yaml
kubectl apply -f ./artifacts/service.yaml

kubectl scale --replicas=0 deployment https-rest-webpush -n allotr
kubectl scale --replicas=1 deployment https-rest-webpush -n allotr