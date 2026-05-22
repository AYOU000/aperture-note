from prisma import Prisma

# Global singleton to be used across all FastAPI modules
prisma_client = Prisma()
