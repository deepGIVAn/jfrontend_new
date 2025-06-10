# Build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy app source
COPY . .

# Build the application
RUN NODE_OPTIONS="--max-old-space-size=1024" npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy built assets from builder
COPY --from=builder /app/build ./build
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/public ./public

# Install production dependencies only
RUN npm install --production

# Expose port
EXPOSE 3000

# Start the server
CMD ["npm", "run", "start"]