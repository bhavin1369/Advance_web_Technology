# Deployment Guide

This guide covers deploying the E-Commerce & Job Search Platform API to various hosting platforms.

## Pre-Deployment Checklist

- [ ] Update `.env` file for production
- [ ] Test API locally with `node test-api.js`
- [ ] Update JWT_SECRET to a strong value
- [ ] Set NODE_ENV=production
- [ ] Add security headers and rate limiting
- [ ] Set up MongoDB Atlas (or production MongoDB instance)
- [ ] Configure CORS for your frontend domain
- [ ] Add logging and monitoring

## Environment Configuration for Production

### .env.production
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce_db?retryWrites=true&w=majority
JWT_SECRET=your_very_secure_random_secret_key_minimum_32_characters_long_change_this
BCRYPT_ROUNDS=12
LOG_LEVEL=info
```

## 1. Deployment on Heroku

### Prerequisites
- Heroku CLI installed
- Heroku account

### Steps

```bash
# Login to Heroku
heroku login

# Create new Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your_secure_secret_key

# Deploy
git push heroku main

# View logs
heroku logs --tail

# Restart app
heroku restart
```

### Procfile
Create a `Procfile` in root:
```
web: node server.js
```

## 2. Deployment on Railway

### Steps

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link project
railway link

# Set environment variables
railway variables

# Deploy
railway deploy

# View logs
railway logs
```

## 3. Deployment on Vercel (Serverless)

### Note: Vercel is better for frontend. For backend, prefer Railway, Render, or EC2.

If you want to use Vercel:

1. Create `vercel.json`:
```json
{
  "buildCommand": "npm install",
  "outputDirectory": ".",
  "devCommand": "npm run dev",
  "framework": "express"
}
```

2. Deploy:
```bash
vercel --prod
```

## 4. Deployment on Render

### Steps

1. Push code to GitHub
2. Create account on https://render.com
3. Click "New" → "Web Service"
4. Connect GitHub repository
5. Configure:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Add environment variables
7. Deploy

## 5. Deployment on DigitalOcean App Platform

### Steps

1. Push code to GitHub
2. Create account on DigitalOcean
3. Click "Create" → "Apps"
4. Connect GitHub repository
5. Configure:
   - **Output Directory**: Leave blank
   - **Run Command**: `npm start`
   - **HTTP Port**: 5000
6. Add environment variables
7. Deploy

## 6. Deployment on AWS EC2

### Prerequisites
- AWS account
- Key pair created

### Steps

```bash
# Connect to EC2 instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Install PM2 (Process Manager)
sudo npm install -g pm2

# Clone repository
git clone your-repo-url
cd your-repo

# Install dependencies
npm install

# Start with PM2
pm2 start server.js --name "ecommerce-api"
pm2 startup
pm2 save

# Install and configure Nginx
sudo yum install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Nginx Configuration
Create `/etc/nginx/conf.d/ecommerce-api.conf`:
```nginx
upstream ecommerce_api {
    server localhost:5000;
}

server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://ecommerce_api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 7. Deployment on Google Cloud Run

### Steps

```bash
# Install Google Cloud CLI
curl https://sdk.cloud.google.com | bash

# Authenticate
gcloud auth login

# Create a Dockerfile
```

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

### Deploy
```bash
# Build and deploy
gcloud run deploy ecommerce-api \
  --source . \
  --platform managed \
  --region us-central1 \
  --memory 512Mi \
  --timeout 3600
```

## 8. Docker Deployment (Any Platform)

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy app
COPY . .

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:5000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start app
CMD ["node", "server.js"]
```

### docker-compose.yml
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:6
    container_name: ecommerce_mongodb
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password
    volumes:
      - mongodb_data:/data/db

  api:
    build: .
    container_name: ecommerce_api
    ports:
      - "5000:5000"
    environment:
      NODE_ENV: production
      MONGODB_URI: mongodb://admin:password@mongodb:27017/ecommerce_db?authSource=admin
      JWT_SECRET: your_secret_key
    depends_on:
      - mongodb
    restart: unless-stopped

volumes:
  mongodb_data:
```

### Run Docker Compose
```bash
docker-compose up -d
```

## 9. Deployment on AWS Lambda (Serverless)

### Install Serverless Framework
```bash
npm install -g serverless
```

### Create serverless.yml
```yaml
service: ecommerce-api

provider:
  name: aws
  runtime: nodejs18.x
  region: us-east-1
  environment:
    MONGODB_URI: ${env:MONGODB_URI}
    JWT_SECRET: ${env:JWT_SECRET}

functions:
  api:
    handler: handler.main
    events:
      - http:
          path: /{proxy+}
          method: ANY
```

### handler.js
```javascript
const app = require('./server');

exports.main = async (event, context) => {
  // Lambda handler wrapper for express
  return serverless(app)(event, context);
};
```

## Post-Deployment Checklist

- [ ] Verify API is running: `curl https://your-api-domain.com/api/health`
- [ ] Test search functionality
- [ ] Test product and job creation
- [ ] Monitor logs
- [ ] Set up SSL certificate (if not automatic)
- [ ] Configure custom domain
- [ ] Set up database backups
- [ ] Enable monitoring and alerts
- [ ] Test CORS with frontend
- [ ] Verify environment variables are set

## Monitoring & Logging

### Tools Recommended

1. **Sentry** - Error tracking
```bash
npm install @sentry/node
```

2. **Winston** - Logging
```bash
npm install winston
```

3. **New Relic** - Performance monitoring
```bash
npm install newrelic
```

4. **Datadog** - Infrastructure monitoring

## Security Recommendations

1. **Use HTTPS** - Always use SSL/TLS certificates
2. **Rate Limiting** - Add express-rate-limit
3. **Input Validation** - Use express-validator
4. **CORS** - Restrict to specific origins
5. **Authentication** - Use JWT with strong secrets
6. **Database** - Use IP whitelisting
7. **Secrets** - Use environment variables, never hardcode
8. **Updates** - Keep dependencies updated
9. **Monitoring** - Set up alerts for errors

## Rollback Strategy

### If deployment fails:

```bash
# Heroku
heroku rollback

# Railway
railway rollback

# Manual (for own servers)
git revert <commit-hash>
git push
npm restart
```

## Performance Optimization

1. **Enable Caching**
```javascript
app.use(compression());
```

2. **Database Indexing** - Already configured in models

3. **Connection Pooling** - MongoDB handles automatically

4. **Static Asset Caching** - Use CDN for images

5. **API Response Caching** - Consider Redis

## Cost Estimation

| Platform | Tier | Monthly Cost |
|----------|------|--------------|
| Heroku | Basic | $7+ |
| Railway | Usage-based | $5-20 |
| Render | Starter | $7 |
| DigitalOcean | Droplet | $5-24 |
| AWS EC2 | t3.micro free tier | $0-20 |
| Google Cloud Run | Free tier | $0-10 |
| Vercel | Pro | $20 |

## Troubleshooting

### Application won't start
```bash
# Check logs
heroku logs --tail
railway logs
pm2 logs

# Verify environment variables
heroku config
```

### Database connection issues
- Verify connection string
- Check MongoDB firewall/IP whitelist
- Ensure database is running
- Verify credentials

### High memory usage
- Enable Node.js memory limits
- Optimize database queries
- Enable caching

### Slow response times
- Check database query performance
- Add missing indexes
- Enable compression
- Implement caching

## CI/CD Setup

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npm run build
      - name: Deploy
        run: |
          # Your deployment script here
```

## Support & Resources

- Node.js Deployment: https://nodejs.org/en/docs/guides/nodejs-web-app/
- Express Deployment: https://expressjs.com/en/advanced/best-practice-performance.html
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- Heroku: https://devcenter.heroku.com/
- Railway: https://docs.railway.app/
- AWS Documentation: https://docs.aws.amazon.com/
