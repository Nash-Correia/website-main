### ⊙ Install Nginx

```shell
sudo apt install nginx -y
```

### ⊙ Install node js 12.x, yarn & pm2

- Install node 12:
  ```shell
  curl -sL https://deb.nodesource.com/setup_12.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```
- Install yarn:
  ```shell
  sudo npm i yarn -g
  ```
- Install [PM2](https://pm2.io):
  ```shell
  sudo npm i pm2 -g
  ```

### ⊙ Set up directory and clone repo

```shell
sudo mkdir -p  /srv/www/
sudo chown ubuntu:ubuntu /srv/www/
git clone <your repo>
```

### ⊙ Install postgres

```shell
sudo apt-get install wget ca-certificates
wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | sudo apt-key add -
sudo sh -c 'echo "deb http://apt.postgresql.org/pub/repos/apt/ `lsb_release -cs`-pgdg main" >> /etc/apt/sources.list.d/pgdg.list'
sudo apt-get install postgresql postgresql-contrib -y
```

### Create database & db user

```shell
sudo su postgres
psql
CREATE DATABASE <db_name>;
CREATE USER <db_user> WITH PASSWORD '<password>';
GRANT ALL PRIVILEGES ON DATABASE  <db_name> TO <db_user>;

# restore db
pg_restore -h localhost -p 5432 -U <db_name> -d old_db -v <backup_file>.sql;
```

### ⊙ Build Project

```shell
sudo mkdir -p  /srv/www/
sudo chown ubuntu:ubuntu /srv/www/
git clone <your repo>
```

### ⊙ Start frontend project

```shell
cd cms && pm2 start app.js
cd frontend && pm2 start npm --name "frontend" -- run start
```

### ⊙ Install certbot

```shell
sudo apt-get install software-properties-common -y && sudo add-apt-repository universe -y && sudo add-apt-repository ppa:certbot/certbot -y && sudo apt-get update -y && sudo apt-get install python-certbot-nginx -y
```

### Generate certificate

```shell
sudo certbot certonly --webroot -n --agree-tos --force-renewal -w /srv/www/_letsencrypt --email <emaill> -d beshak.org
```
