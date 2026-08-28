## 2024-08-28 - Missing PostgreSQL Indexes in Prisma Schema
**Learning:** Prisma does not automatically generate database indexes for `@relation` fields on PostgreSQL databases. This leads to sequential table scans during relation lookups (e.g. fetching all projects for a user, or all tasks for a project), which is a major performance bottleneck for a backend as data grows.
**Action:** When adding or encountering foreign keys in Prisma schemas (`@relation`), always explicitly define indexes using `@@index([fieldName])` unless there's a specific reason not to.
