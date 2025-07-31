# Dockerfile

# 1. --- Builder Stage ---
FROM node:18-alpine AS builder
WORKDIR /opt/app

COPY package.json yarn.lock ./
# Or for npm: COPY package.json package-lock.json ./
RUN yarn install --production=false

COPY . .

ENV NODE_ENV=production
# Increase memory limit for the build command
RUN NODE_OPTIONS=--max-old-space-size=4096 yarn build


# 2. --- Runner Stage ---
FROM node:18-alpine
WORKDIR /opt/app
ENV NODE_ENV=production

COPY --from=builder /opt/app/dist ./dist
COPY --from=builder /opt/app/build ./build
COPY --from=builder /opt/app/node_modules ./node_modules
COPY --from=builder /opt/app/package.json ./

EXPOSE 1337
CMD ["yarn", "start"]
# Or for npm: CMD ["npm", "run", "start"]