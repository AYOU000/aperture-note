## 2025-03-01 - [Prisma PostgreSQL Foreign Key Indexes]
**Learning:** In Prisma schema with PostgreSQL, foreign key relations do not automatically get indexes generated. This means accessing relation data (like a User's Projects, or a Project's Tasks) would lead to sequential table scans and create a performance bottleneck as the tables grow.
**Action:** Always add explicit `@@index([foreignKeyId])` directives on child models referencing parent models in `schema.prisma` when using PostgreSQL to ensure fast relational queries.
