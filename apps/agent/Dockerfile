FROM python:3.11-slim
WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends libssl-dev libatomic1 && rm -rf /var/lib/apt/lists/*

# Prisma's Python client needs Node and npm: copy just those two from the official image.
COPY --from=node:22-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:22-slim /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm

COPY apps/agent/requirements.txt .
COPY apps/server/prisma/schema.prisma /tmp/schema.prisma
RUN pip install --no-cache-dir -r requirements.txt

COPY apps/agent/ .

# Generated at build time so containers start without downloading anything.
RUN prisma generate --schema=/tmp/schema.prisma --generator py

EXPOSE 8000
CMD ["python", "main.py"]