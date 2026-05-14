from prisma import Prisma

# Global Prisma connection pool to avoid opening/closing a connection per request
prisma_client = Prisma()
