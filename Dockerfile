# Dockerfile

# 1. --- Builder Stage ---
# This stage installs all dependencies and builds the TypeScript source.
FROM node:18-alpine AS builder
WORKDIR /opt/app

# Copy package files and install ALL dependencies (including devDependencies for building)
COPY package.json yarn.lock ./
# Or for npm: COPY package.json package-lock.json ./
RUN yarn install --production=false

# Copy the rest of the source code
COPY . .

# Build the TypeScript project
ENV NODE_ENV=production
RUN yarn build


# 2. --- Runner Stage ---
# This stage creates the final, lean image with only what's needed for production.
FROM node:18-alpine
WORKDIR /opt/app
ENV NODE_ENV=production

# Copy compiled application from the builder stage
COPY --from=builder /opt/app/dist ./dist

# Copy the built admin panel
COPY --from=builder /opt/app/build ./build

# Copy production node_modules
COPY --from=builder /opt/app/node_modules ./node_modules

# Copy package.json to be able to run the 'start' script
COPY --from=builder /opt/app/package.json ./

# Expose the port Strapi listens on
EXPOSE 1337

# The 'strapi start' command is smart enough to run the compiled JS from the dist folder.
CMD ["yarn", "start"]
# Or for npm: CMD ["npm", "run", "start"]