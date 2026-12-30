#stage1 (the building stage typescript==> javascript)
FROM node:20-alpine AS build-stage
WORKDIR /builder-app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build


#stage2 (the running stage)
FROM node:20-alpine AS runner 
#As runner is a new stage, we need to set the working directory again AS means we are creating a new stage
WORKDIR /app
COPY --from=build-stage /builder-app/package*.json ./
RUN npm ci --omit=dev 
#install only production dependencies not dev dependencies
COPY --from=build-stage /builder-app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.js"]
#this is multistage dockerfile, first stage is for building the typescript code to javascript and second stage is for running the application.