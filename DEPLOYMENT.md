# 🚀 Deployment Guide for Agroic Marketplace

This guide covers various deployment options for the Agroic agricultural marketplace platform.

## 📋 Prerequisites

- Node.js (v14.6 or higher)
- MongoDB database
- Domain name (optional)
- SSL certificate (for production)

## 🌐 Deployment Options

### 1. Heroku Deployment

#### Backend Deployment

1. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGO_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set PAYPAL_CLIENT_ID=your_paypal_client_id
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

#### Frontend Deployment

1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Heroku**
   ```bash
   # From root directory
   git subtree push --prefix=frontend heroku main
   ```

### 2. Vercel Deployment (Frontend)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Set Environment Variables**
   - Go to Vercel dashboard
   - Add environment variables:
     - `REACT_APP_GOOGLE_KEY`
     - `REACT_APP_API_URL`

### 3. Netlify Deployment (Frontend)

1. **Build Command**
   ```bash
   npm run build --prefix frontend
   ```

2. **Publish Directory**
   ```
   frontend/build
   ```

3. **Environment Variables**
   - Add in Netlify dashboard:
     - `REACT_APP_GOOGLE_KEY`
     - `REACT_APP_API_URL`

### 4. DigitalOcean App Platform

1. **Create App**
   - Connect GitHub repository
   - Select Node.js as runtime

2. **Configure Build Settings**
   ```yaml
   build_command: npm run build --prefix frontend
   run_command: npm start
   ```

3. **Environment Variables**
   - Add all required environment variables

### 5. AWS Deployment

#### Using Elastic Beanstalk

1. **Install EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize EB**
   ```bash
   eb init
   eb create production
   ```

3. **Deploy**
   ```bash
   eb deploy
   ```

#### Using EC2

1. **Launch EC2 Instance**
   - Ubuntu 20.04 LTS
   - t2.micro (free tier)

2. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install nodejs npm nginx
   ```

3. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/agroic-marketplace.git
   cd agroic-marketplace
   ```

4. **Install and Build**
   ```bash
   npm install
   cd frontend && npm install && npm run build
   cd ..
   ```

5. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Start Application**
   ```bash
   npm start
   ```

## 🗄 Database Setup

### MongoDB Atlas (Recommended)

1. **Create Cluster**
   - Sign up at [MongoDB Atlas](https://cloud.mongodb.com)
   - Create a new cluster
   - Choose appropriate region

2. **Configure Access**
   - Add IP address to whitelist
   - Create database user
   - Get connection string

3. **Update Environment Variables**
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/agroic
   ```

### Local MongoDB

1. **Install MongoDB**
   ```bash
   # Ubuntu/Debian
   sudo apt install mongodb
   
   # macOS
   brew install mongodb
   
   # Windows
   # Download from https://www.mongodb.com/try/download/community
   ```

2. **Start MongoDB**
   ```bash
   sudo systemctl start mongodb
   # or
   mongod
   ```

## 🔧 Environment Configuration

### Production Environment Variables

```env
# Server Configuration
NODE_ENV=production
PORT=5000

# Database
MONGO_URI=your_production_mongodb_uri

# Security
JWT_SECRET=your_strong_jwt_secret

# Payment
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret

# Email (if using email features)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# File Upload
MAX_FILE_SIZE=5000000
UPLOAD_PATH=uploads/

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend Environment Variables

```env
# API Configuration
REACT_APP_API_URL=https://your-api-domain.com/api

# Google Maps
REACT_APP_GOOGLE_KEY=your_google_maps_api_key

# PayPal
REACT_APP_PAYPAL_CLIENT_ID=your_paypal_client_id

# App Configuration
REACT_APP_NAME=Agroic
REACT_APP_VERSION=1.0.0
```

## 🔒 Security Considerations

### SSL/HTTPS
- Always use HTTPS in production
- Obtain SSL certificate (Let's Encrypt is free)
- Configure redirect from HTTP to HTTPS

### Environment Variables
- Never commit `.env` files
- Use strong, unique secrets
- Rotate secrets regularly

### Database Security
- Use strong passwords
- Enable authentication
- Restrict network access
- Regular backups

### API Security
- Implement rate limiting
- Validate all inputs
- Use HTTPS only
- Regular security updates

## 📊 Monitoring and Logging

### Application Monitoring
- Set up error tracking (Sentry, Bugsnag)
- Monitor performance metrics
- Set up uptime monitoring

### Logging
```javascript
// Example logging configuration
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '14'
        
    - name: Install dependencies
      run: |
        npm install
        cd frontend && npm install
        
    - name: Build frontend
      run: cd frontend && npm run build
      
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "your-app-name"
        heroku_email: "your-email@example.com"
```

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check Node.js version
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and reinstall

2. **Database Connection Issues**
   - Verify MongoDB URI
   - Check network connectivity
   - Ensure database is running

3. **Environment Variable Issues**
   - Verify all required variables are set
   - Check variable names (case-sensitive)
   - Restart application after changes

4. **CORS Issues**
   - Configure CORS properly
   - Check allowed origins
   - Verify preflight requests

### Performance Optimization

1. **Frontend**
   - Enable gzip compression
   - Optimize images
   - Use CDN for static assets
   - Implement lazy loading

2. **Backend**
   - Enable database indexing
   - Implement caching
   - Optimize queries
   - Use connection pooling

## 📈 Scaling Considerations

### Horizontal Scaling
- Use load balancers
- Implement session management
- Database sharding
- Microservices architecture

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Implement caching layers
- Use CDN for static content

## 🔄 Backup Strategy

### Database Backups
```bash
# MongoDB backup
mongodump --uri="mongodb://localhost:27017/agroic" --out=backup/

# Restore
mongorestore --uri="mongodb://localhost:27017/agroic" backup/agroic/
```

### File Backups
- Regular file system backups
- Cloud storage integration
- Automated backup scripts

## 📞 Support

For deployment issues:
1. Check this guide
2. Review application logs
3. Check server resources
4. Contact support team

---

**Note**: Always test deployments in a staging environment before deploying to production.
