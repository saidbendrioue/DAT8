# Build stage: Maven compiles Angular and packages the Spring Boot JAR
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

COPY pom.xml .
COPY frontend/pom.xml frontend/
COPY backend/pom.xml backend/

COPY frontend/package.json frontend/package-lock.json frontend/
COPY frontend/angular.json frontend/tsconfig.json frontend/tsconfig.app.json frontend/tsconfig.spec.json frontend/
COPY frontend/proxy.conf.json frontend/
COPY frontend/public frontend/public
COPY frontend/src frontend/src

COPY backend/src backend/src

RUN mvn clean package -DskipTests -B

# Runtime stage
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

RUN addgroup -S app && adduser -S app -G app
USER app

COPY --from=build /app/backend/target/backend-*.jar app.jar

EXPOSE 8080
ENV PORT=8080

ENTRYPOINT ["sh", "-c", "java -jar app.jar --server.port=${PORT}"]
