FROM node:22
WORKDIR /nest
COPY package.json ./
RUN npm install
COPY . .
#RUN npm run build
#CMD [ "node", "dist/main.js" ]
EXPOSE 4000
CMD [ "npm", "run", "start:dev" ]