# Dockerfile
FROM node:20-alpine

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm ci --production

# Copy source
COPY . .

# Expose port (for running as long-running container)
ENV PORT=3000
EXPOSE 3000

# Default command
CMD ["node", "server.js"]
