FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/ai/package.json apps/ai/package.json
COPY packages/contracts/package.json packages/contracts/package.json
RUN npm install

FROM node:22-alpine
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 3344
CMD ["npm", "run", "dev:ai"]
