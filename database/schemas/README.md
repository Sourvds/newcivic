# LocalPulse Schema Notes

## Collections
- `users`: citizen and admin accounts with hashed passwords and role metadata.
- `complaints`: report payload, AI enrichment, workflow status, geolocation, and timeline history.
- `departments`: routing targets for categories and default SLA expectations.
- `auditlogs`: immutable records for complaint creation, status transitions, and AI fallbacks.

## Workflow
`Submitted -> Under Review -> Assigned -> In Progress -> Resolved -> Rejected`

