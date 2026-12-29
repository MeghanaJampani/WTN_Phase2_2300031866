# Day 12 - Apache Kafka Event-Driven Microservices

## Aim
Publish student registration events from `student-service` to the `student-events` Kafka topic and consume them in `marks-service` to initialize marks sheets asynchronously.

## 1. Start Apache Kafka Broker (Docker KRaft Mode)
```powershell
docker compose up -d
```
Wait ~10 seconds for `wtn-kafka-broker` to listen on `localhost:9092`.

## 2. Optional CLI Topic Verification
```powershell
docker exec -it wtn-kafka-broker /opt/kafka/bin/kafka-topics.sh --list --bootstrap-server localhost:9092
docker exec -it wtn-kafka-broker /opt/kafka/bin/kafka-console-consumer.sh --topic student-events --from-beginning --bootstrap-server localhost:9092
```

## 3. Run Microservices & Tests
```powershell
# Unit tests (no Kafka broker needed)
cd student-service; mvn test
cd ..\marks-service; mvn test

# Run both apps (requires Kafka running)
cd student-service; mvn spring-boot:run   # Port 8081
cd marks-service;   mvn spring-boot:run   # Port 8083
```

## 4. Publish & Inspect Event
```powershell
curl -X POST http://localhost:8081/students/register `
  -H "Content-Type: application/json" `
  -d "{\"rollNumber\":\"CS2024001\",\"name\":\"Aarav Sharma\",\"email\":\"aarav@university.edu\",\"department\":\"CSE\"}"

# Verify consumer received the event
curl http://localhost:8083/events
```

## Screenshots
Save real Kafka CLI consumer logs, `POST /students/register` response, and `GET /events` output in `screenshots/`.
