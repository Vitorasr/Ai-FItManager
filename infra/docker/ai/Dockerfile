FROM node:22-alpine
WORKDIR /app

COPY package.json package-lock.json* ./
COPY apps/ai/package.json apps/ai/package.json
COPY packages/contracts/package.json packages/contracts/package.json
RUN npm install

COPY . .

EXPOSE 3344
CMD ["npm", "run", "dev:ai"]

