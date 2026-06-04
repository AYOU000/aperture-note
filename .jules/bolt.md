## 2024-06-04 - Prisma on Postgres Foreign Key Indexes
**Learning:** Prisma on PostgreSQL does not automatically create database indexes for foreign key fields defined using the `@relation` attribute. Without explicit `@@index` attributes on these fields, operations like cascaded deletes or `.findMany` fetching nested relations result in sequential table scans.
**Action:** Always explicitly define `@@index` for foreign key columns when mapping models using Prisma on PostgreSQL to avoid performance bottlenecks.
