#!/bin/sh  

cd frontend && yarn && NODE_ENV=production npm run build
cd ../cms && yarn &&  NODE_ENV=production npm run build
pm2 restart all --update-env
sudo service nginx reload
