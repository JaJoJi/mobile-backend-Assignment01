# Assignment 01

This project demonstrates how to containerize a Node.js application with Docker using both single-stage and multi-stage builds.

## 1. Verify Docker

Run the following commands to confirm Docker is installed and working correctly:

```bash
docker --version
docker info
docker run hello-world
```

## 2. Run the Node.js app locally

From the project folder, install dependencies and start the application:

```bash
npm install
npm start
```

## 3. Build the single-stage image

```bash
docker build -f Dockerfile.single -t assignment-01-single:1.0 .
```

## 4. Build the multi-stage image

```bash
docker build -t assignment-01-multi:1.0 .
```

## 5. Run the container

```bash
docker run -d --name assignment-app --env-file .env -p 3000:3000 assignment-01-multi:1.0
```

## 6. Check the container

```bash
docker ps
docker logs assignment-app
curl http://localhost:3000/health
```

## 7. Inspect the container

```bash
docker exec -it assignment-app sh
docker inspect assignment-app
```

## 8. Stop, start, and remove the container

```bash
docker stop assignment-app
docker start assignment-app
docker rm assignment-app
```