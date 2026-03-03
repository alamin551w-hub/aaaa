# Domain Hosting Setup Guide

## Quick Start (Local Development)
The app is configured to run on `http://localhost:3000`

```bash
npm run dev
```

---

## Production Domain Hosting

### Step 1: Update Environment Variables
Edit `.env.production` and replace `YOUR_DOMAIN.COM` with your actual domain:

```env
APP_URL="https://your-domain.com"
VITE_DOMAIN="your-domain.com"
VITE_API_BASE_URL="https://your-domain.com/api"
VITE_HMR_HOST="your-domain.com"  # For hot reload
```

### Step 2: Build for Production
```bash
npm run build
```

This generates optimized files in the `dist/` folder ready for deployment.

### Step 3: Deployment Options

#### Option A: Cloud Hosting (Recommended)
**Vercel** (Node.js runtime)
- Connect GitHub repo → Automatic deployments
- Set environment variables in project settings
- Deploy: `npm run build`

**Netlify** (Static)
- Upload `dist/` folder
- Set build command: `npm run build`
- Set publish directory: `dist`

**Render.com**
- Deploy from Git
- Build command: `npm run build`
- Start command: `npm run preview`

#### Option B: VPS / Self-Hosted
1. Build: `npm run build`
2. Serve the `dist/` folder with:
   - **Nginx** (reverse proxy to port 3000)
   - **Apache** (with mod_proxy)
   - **Docker** container

#### Option C: Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist /app/dist
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

### Step 4: SSL/HTTPS Configuration
Your domain needs HTTPS for production. Options:
- Let's Encrypt (Free) - via Certbot or hosting provider
- Cloudflare (Free tier includes SSL)
- AWS Certificate Manager (if using AWS)

### Step 5: DNS Configuration
Point your domain to hosting provider:
```
A Record: your-domain.com → your-server-ip
CNAME: www.your-domain.com → your-domain.com
```

---

## Environment Variables Reference

| Variable | Purpose | Example |
|----------|---------|---------|
| `APP_URL` | Application root URL | `https://vividflow.com` |
| `VITE_DOMAIN` | Custom domain name | `vividflow.com` |
| `VITE_API_BASE_URL` | API endpoint | `https://api.vividflow.com` |
| `VITE_ENABLE_HTTPS` | Force HTTPS | `true` |
| `VITE_HMR_HOST` | Hot reload host | `vividflow.com` |
| `VITE_HMR_PROTOCOL` | Hot reload protocol | `wss` (WSS for HTTPS) |
| `GEMINI_API_KEY` | Google AI API key | `your-api-key` |
| `DISABLE_HMR` | Disable hot reload | `true` (production) |

---

## Port Configuration

**Development**: Port 3000 (configurable via `VITE_PORT`)
**Production**: Typically served behind reverse proxy (Nginx/Apache on port 80/443)

---

## Common Hosting Platforms

### Vercel (Recommended for React/Vite)
```bash
npm i -g vercel
vercel login
vercel
```

### Netlify
- Drag & drop `dist/` folder, or
- Connect GitHub for CI/CD

### AWS Amplify
```bash
npm install -g @aws-amplify/cli
amplify init
amplify publish
```

### DigitalOcean App Platform
- Connect GitHub repo
- Set build command: `npm run build`
- Set run command: `npm run preview`

---

## Troubleshooting Domain Issues

**Problem**: Mixed content (HTTP/HTTPS)
- Solution: Ensure `VITE_HMR_PROTOCOL=wss` in production

**Problem**: CORS errors
- Solution: Configure CORS headers on your API server

**Problem**: Hot reload not working on custom domain
- Solution: Update `VITE_HMR_HOST` to your domain

**Problem**: Static files 404 errors
- Solution: Ensure `dist/` folder is properly deployed
- Check web server is configured to serve from `dist/` directory

---

## Security Checklist

- [ ] Use HTTPS (SSL certificate installed)
- [ ] Environment variables not exposed in build
- [ ] API keys stored securely (use hosting platform secrets)
- [ ] Set security headers (CSP, X-Frame-Options, etc.)
- [ ] Enable GZIP compression
- [ ] Configure cachingheaders for assets
