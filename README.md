# Assignment 01

## 1. Verify Docker

docker --version
docker info
docker run hello-world

## 2. Run Node.js

npm install
npm start

## 3. Build Single-stage

docker build -f Dockerfile.single -t assignment-01-single:1.0 .

## 4. Build Multi-stage

docker build -t assignment-01-multi:1.0 .

## 5. Run

docker run -d --name assignment-app --env-file .env -p 3000:3000 assignment-01-multi:1.0

## 6. Check

docker ps
docker logs assignment-app
curl http://localhost:3000/health

## 7. Inspect

docker exec -it assignment-app sh
docker inspect assignment-app

## 8. Stop / Start / Remove

docker stop assignment-app
docker start assignment-app
docker rm assignment-app