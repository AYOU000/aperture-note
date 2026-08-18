## 2024-05-24 - Missing Foreign Key Indexes in Prisma
**Learning:** Prisma does not automatically generate indexes for relation fields (foreign keys) on PostgreSQL.
**Action:** Always add `@@index([foreignKeyId])` to models with relations to avoid sequential table scans and improve query performance.
