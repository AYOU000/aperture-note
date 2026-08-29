## 2024-06-25 - [Database indexes on Prisma foreign keys]
**Learning:** Prisma does not auto-generate database indexes on foreign key relations in PostgreSQL, unlike some other ORMs or databases.
**Action:** When adding foreign keys to the Prisma schema for PostgreSQL, always explicitly define indexes (e.g., `@@index([userId])`) to prevent potential database performance bottlenecks from sequential table scans.
