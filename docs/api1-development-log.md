# API1 Development Log - Car Value API

## Branch Creation
Feature branch created for isolated API1 development.

![Branch Screenshot](./screenshots/01-git-branch-feature-api1.png)

---

## Jira Task Progress
Test case design completed and unit testing in progress.

![Jira Screenshot](./screenshots/02-jira-api1-in-progress.png)

---

### RED Phase Failing Tests
Unit tests were executed before implementing the service.
The tests failed as expected, confirming the TDD RED phase.

![03-red](./screenshots/03-jest-tests-red.png)

---

## GREEN Phase Passing Tests
Service implemented and tests re-run.
All unit tests passed, confirming the implementation meets requirements.

![04-green](./screenshots/04-jest-tests-green.png)

---

## API Architecture Diagram
Diagram showing the flow between the client, Express API endpoint, service layer, and JSON response.

![05-architecture](./screenshots/05-api1-architecture-diagram.png)

---

## API Endpoint Testing Success

POST /api/car-value tested with valid input.  
API returned correct car value with HTTP 200 OK.

![06-api-success](./screenshots/06-api-endpoint-success.png)

---

## API Endpoint Testing Error Case

POST /api/car-value tested with invalid input.  
API returned error response with HTTP 400.

![07-api-error](./screenshots/07-api-endpoint-error.png)

---

## API Route Testing (Supertest)
Supertest was used to test the POST /api/car-value endpoint.
All test suites and tests passed.

![08-supertest](./screenshots/08-supertest-route-tests-pass.png)

---