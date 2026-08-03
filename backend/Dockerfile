FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the TypeScript code
RUN npm run build

# Generate Prisma Client
RUN npx prisma generate

# Hugging Face runs on port 7860
ENV PORT=7860
EXPOSE 7860

# Start the application
CMD ["npm", "start"]
