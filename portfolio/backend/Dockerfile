FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /build
COPY pom.xml .
COPY src src
RUN mvn -B package
FROM eclipse-temurin:17-jre
ENV LAB_BIND=0.0.0.0
COPY --from=build /build/target/lab-1.0.0.jar /lab.jar
USER 10001
EXPOSE 8086
ENTRYPOINT ["java","-jar","/lab.jar"]
