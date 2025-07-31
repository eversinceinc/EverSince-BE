# Dockerfile

# 1. --- Builder Stage ---
# Get the base node image
FROM node:18-alpine AS builder

# Set the working directory
WORKDIR /opt/app

# Copy package.json and package-lock.json to the directory
COPY package.json ./
COPY yarn.lock ./
# Or for npm:
# COPY package-lock.json ./

# Install dependencies
RUN yarn install
# Or for npm:
# RUN npm install

# Copy the rest of the files
COPY . .

# Build the app
ENV NODE_ENV=production
RUN yarn build
# Or for npm:
# RUN npm run build


# 2. --- Runner Stage ---
# Get the base node image
FROM node:18-alpine

# Set the working directory
WORKDIR /opt/app

# Set to production mode
ENV NODE_ENV=production

# Copy the build artifacts from the builder stage
COPY --from=builder /opt/app/package.json ./
COPY --from=builder /opt/app/yarn.lock ./
# Or for npm:
# COPY --from=builder /opt/app/package-lock.json ./

# Copy the built application
COPY --from=builder /opt/app/dist ./dist
COPY --from=builder /opt/app/node_modules ./node_modules
COPY --from=builder /opt/app/config ./config
COPY --from=builder /opt/app/database ./database
COPY --from=builder /opt/app/public ./public
COPY --from=builder /opt/app/.env.example ./.env

# Expose the port Strapi is running on
EXPOSE 1337

# Start the app
CMD ["yarn", "start"]
# Or for npm:
# CMD ["npm", "run", "start"]