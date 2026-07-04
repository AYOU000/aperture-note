## 2024-07-04 - [Missing foreign key indexes on Prisma/PostgreSQL]
**Learning:** [Prisma does not automatically generate database indexes on relation (foreign key) fields when using PostgreSQL. This is a codebase-specific anti-pattern because omitting them leads to potential database performance bottlenecks due to sequential table scans.]
**Action:** [Always manually define explicitly indexed relationships (e.g., `@@index([foreignKeyId])`) when adding new relations or foreign keys in the Prisma schema for PostgreSQL.]
