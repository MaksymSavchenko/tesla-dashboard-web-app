# Contract Tests (placeholder)

This folder will contain failing contract tests that assert the API surface defined in `vehicles.openapi.yaml`.

Example test cases (to be implemented by test harness):
- GET `/me` returns 200 with owner id and linked_vehicles
- GET `/vehicles` returns 200 with array of Vehicle objects
- GET `/vehicles/{vehicleId}` returns 200 with telemetry_snapshot object
