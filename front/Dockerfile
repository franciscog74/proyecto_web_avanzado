FROM node:22
WORKDIR /next
COPY package*.json ./
RUN npm install
COPY . .
#RUN npm run build
#CMD ["npm", "run", "start"]
EXPOSE 3000
CMD ["npm", "run", "dev"]