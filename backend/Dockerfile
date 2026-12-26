
FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build TypeScript
RUN npm run build

EXPOSE 8000

# Apply migrations and start server
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/index.js"]
