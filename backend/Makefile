.PHONY: up down logs build run migrate-clean

COMPOSE = docker compose -f docker/docker-compose.yml

# Docker
docker-up:
	$(COMPOSE) up -d

docker-down:
	$(COMPOSE) down

docker-logs:
	$(COMPOSE) logs -f

# Backend
build:
	./gradlew build

run:
	./gradlew bootRun

# Migrations (Flyway)
migrate-clean:
	./gradlew flywayClean
