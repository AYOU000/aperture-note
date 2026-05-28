from prisma import Prisma

# ⚡ Bolt Optimization:
# Create a single global Prisma instance to enable connection pooling.
# This prevents instantiating and connecting a new Prisma client on every API request,
# significantly reducing latency and preventing connection exhaustion.
prisma_client = Prisma()
