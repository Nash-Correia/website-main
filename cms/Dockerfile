FROM strapi/strapi:3.1.5-alpine

WORKDIR /cms

COPY ./package.json ./
COPY ./yarn.lock ./
RUN yarn install --frozen-lockfile


COPY . .

ENV NODE_ENV production
RUN yarn
RUN yarn build

EXPOSE 1337

CMD ["yarn", "start"]
