FROM node:12.22.12-alpine

WORKDIR /frontend

COPY ./package.json ./
COPY ./yarn.lock ./
RUN yarn install --frozen-lockfile


COPY . .

ENV HOST 0.0.0.0

ENV NUXT_BASE_URL=https://www.iiasadvisory.com/
ENV STRAPI_CMS_URL=https://cms.iiasadvisory.com/
ENV ADRIAN_URL=https://www.iiasadrian.com/

RUN yarn build

EXPOSE 3000

CMD [ "yarn", "start" ]
