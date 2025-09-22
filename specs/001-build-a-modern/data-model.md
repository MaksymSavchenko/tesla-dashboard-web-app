# Data Model

## Entities

- Owner
  - id: string (Tesla account id)
  - email: string (optional)
  - consented_at: string (ISO timestamp)
  - linked_vehicles: array of Vehicle.id

- Vehicle
  - id: string (Tesla vehicle id)
  - display_name: string
  - partial_vin: string
  - last_seen_at: string (ISO timestamp)
  - telemetry_snapshot: object
    - battery_level: number (0-100)
    - charging_state: string
    - latitude: number
    - longitude: number
    - hvac_on: boolean
    - lock_state: string
    - odometer_km: number
    - firmware_version: string
    - tire_pressures: object (optional)
  - trip_summaries: array of TripSummary
  - charging_sessions: array of ChargingSession

- TripSummary
  - id: string
  - start_time: string
  - end_time: string
  - distance_km: number
  - energy_used_kwh: number

- ChargingSession
  - id: string
  - start_time: string
  - end_time: string
  - energy_added_kwh: number
  - charge_state: string

## Storage Notes
- No persistent database for MVP. Telemetry snapshots and light caching stored client-side (session/local storage) or ephemeral serverless cache.
