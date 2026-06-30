FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/web/package.json apps/web/package.json
COPY packages/contracts/package.json packages/contracts/package.json
RUN npm install
COPY . .
WORKDIR /app/apps/web
EXPOSE 5173
CMD ["npm", "run", "dev"]
