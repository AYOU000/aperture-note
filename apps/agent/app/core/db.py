from prisma import Prisma

# Global singleton instance for Prisma connection
# Managed in main.py lifespan context manager
prisma_client = Prisma()
