## 2024-06-18 - Missing Foreign Key Indexes in Prisma/PostgreSQL
**Learning:** When using Prisma ORM with PostgreSQL, relation fields (like `userId` linking to `User`, or `projectId` linking to `Project`) do not automatically generate database indexes. This can lead to severe performance bottlenecks due to sequential table scans when querying child records (e.g. `prisma.project.findMany({ where: { userId } })`).
**Action:** Always explicitly define `@@index([foreignKey])` on models that have foreign keys/relations in the `schema.prisma` file to ensure optimal database query performance.
