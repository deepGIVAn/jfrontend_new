# Build stage
FROM node:22-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
# RUN npm install && npm cache clean --force
RUN npm ci --no-audit --no-fund --force --legacy-peer-deps && npm cache clean --force

# Copy app source
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM node:22-alpine

WORKDIR /app

# Copy built assets from builder
COPY --from=builder /app/build ./build
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/app/data ./app/data

# Expose port
EXPOSE 3000

# Start the server
CMD ["npm", "run", "start"]