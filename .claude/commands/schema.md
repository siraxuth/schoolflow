Print current Drizzle schema summary without reading files.

Tables and their key columns (from CLAUDE.md knowledge):
- users: id, email, name, role(admin|driver|parent|school_staff)
- schools: id, name, address, phone
- buses: id, plateNumber, capacity, status, schoolId, currentLat, currentLng
- drivers: id, userId, licenseNumber, status
- routes: id, name, schoolId, stops(jsonb), activeAt
- students: id, name, grade, schoolId, parentId, routeId

All: uuid PK, created_at/updated_at withTimezone.

If schema detail needed: read packages/database/src/schema/<table>.ts
