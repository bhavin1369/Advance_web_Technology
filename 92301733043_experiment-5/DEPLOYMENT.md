# Deployment Guide

## Quick Start

### Local Development
```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

## VPS Deployment (AWS EC2, DigitalOcean)

### 1. Connect to Server
```bash
ssh root@your_server_ip
```

### 2. Install Prerequisites
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB (optional if using Atlas)
sudo apt install -y mongodb

# Install Nginx (optional reverse proxy)
sudo apt install -y nginx

# Install PM2 (process manager)
sudo npm install -g pm2
```

### 3. Clone Repository
```bash
cd /var/www
git clone <your_repo_url> fullstack-app
cd fullstack-app
npm install
```

### 4. Configure Environment
```bash
cp .env.example .env
nano .env  # Edit with your production values
```

### 5. Start Application with PM2
```bash
pm2 start server.js --name "blog-app"
pm2 save
pm2 startup

# Check status
pm2 status
pm2 logs
```

### 6. Configure Nginx Reverse Proxy (Optional)
```bash
sudo nano /etc/nginx/sites-available/default
```

Add:
```nginx
server {
    listen 80;
    server_name your_domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 7. Enable HTTPS with Let's Encrypt
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your_domain.com
```

### 8. Restart Services
```bash
sudo systemctl restart nginx
pm2 restart all
```

## Docker Deployment

### Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
```

### Create docker-compose.yml
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/fullstack-app
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - mongo
  
  mongo:
    image: mongo:5
    volumes:
      - mongo_data:/data/db
    ports:
      - "27017:27017"

volumes:
  mongo_data:
```

### Build and Run
```bash
docker-compose up -d
```

## Heroku Deployment

### 1. Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

### 2. Create Heroku App
```bash
heroku create your-app-name
```

### 3. Add MongoDB Atlas
```bash
heroku addons:create mongolab:sandbox
```

### 4. Configure Environment
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_key
heroku config:set CORS_ORIGIN=https://your-app-name.herokuapp.com
```

### 5. Deploy
```bash
git push heroku main
heroku logs --tail
```

## Database Backups

### MongoDB Atlas (Cloud)
- Automatic daily backups included
- Manual backup via Atlas UI
- Point-in-time recovery available

### Local MongoDB
```bash
# Backup
mongodump --db fullstack-app --out ./backup

# Restore
mongorestore --db fullstack-app ./backup/fullstack-app
```

## Monitoring & Logging

### PM2 Monitoring
```bash
pm2 monit
pm2 logs app
```

### Health Check
```bash
curl http://localhost:3000/api/health
```

## Performance Tips

1. **Enable Compression** ✅ (already enabled)
2. **Use CDN** - For static files
3. **Database Indexing** ✅ (already configured)
4. **Pagination** ✅ (already implemented)
5. **Caching** - Add Redis for sessions
6. **Rate Limiting** - Add express-rate-limit
7. **Monitoring** - Use PM2+ or DataDog

## Security Checklist

- ✅ HTTPS enabled
- ✅ Strong JWT secret
- ✅ Environment variables not in code
- ✅ Password hashing (bcrypt)
- ✅ Input validation
- ✅ CORS configured
- ✅ Security headers (Helmet)
- ⚠️ Add rate limiting
- ⚠️ Add firewall rules
- ⚠️ Regular security updates

## Troubleshooting

**App crashes on startup:**
```bash
pm2 logs app
# Check MongoDB connection
# Verify .env file
```

**Out of memory:**
```bash
pm2 start server.js --max-memory-restart 200M
```

**Database connection timeout:**
- Check network connectivity
- Verify MONGODB_URI
- Check MongoDB service status

## Additional Resources

- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [PM2 Documentation](https://pm2.keymetrics.io/)
