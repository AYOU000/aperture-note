from prisma import Prisma

# Global connection pool for the Python agent
# Using a single instance ensures connection pooling is utilized
# rather than repeatedly opening and closing database connections per request.
prisma_client = Prisma()
