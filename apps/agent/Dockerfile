FROM python:3.11-slim
WORKDIR /app

RUN apt-get update && apt-get install -y libssl-dev libatomic1 && rm -rf /var/lib/apt/lists/*

COPY apps/agent/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY apps/agent/ .

EXPOSE 8000
CMD ["python", "main.py"]