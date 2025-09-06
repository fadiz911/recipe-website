# Setup Guide

## Configuration Overview

- **Backend**: HTTPS server on port 3000 (localhost)
- **Frontend**: HTTPS server on port 443 (fad-ath.cs.bgu.ac.il)
- **API Communication**: Frontend calls backend via HTTPS localhost:3000

## Environment Variables

Make sure your `.env` file contains:
```
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
SPOONACULAR_API_KEY=your_spoonacular_api_key
SESSION_SECRET=your_session_secret
```

## SSL Certificates Setup

Both backend and frontend need SSL certificates. You can use the same certificates for both.

### Generate SSL Certificates

```bash
# Generate private key
openssl genrsa -out privkey.pem 2048

# Generate self-signed certificate
openssl req -new -x509 -key privkey.pem -out fullchain.pem -days 365 -subj "/C=IL/ST=Israel/L=Beer Sheva/O=BGU/CN=fad-ath.cs.bgu.ac.il"
```

### Copy Certificates to Both Directories

```bash
# Copy to backend directory
cp privkey.pem assignment3_2-backend-main/
cp fullchain.pem assignment3_2-backend-main/

# Copy to frontend directory
cp privkey.pem assignment-3-3-frontend/
cp fullchain.pem assignment-3-3-frontend/
```

## Running the Application

### 1. Start Backend (HTTPS on port 3000)
```bash
cd assignment3_2-backend-main
node server_connection.js
```

The backend will be available at:
- **API**: `https://localhost:3000/api/*`

### 2. Start Frontend (HTTPS on port 443)
```bash
cd assignment-3-3-frontend
npm run serve
```

The frontend will be available at:
- **Website**: `https://fad-ath.cs.bgu.ac.il`

## Security Features

- Both backend and frontend on HTTPS with SSL certificates
- Secure session cookies
- Security headers (HSTS, XSS protection, etc.)
- CORS properly configured for cross-origin requests
- SameSite cookie policy 