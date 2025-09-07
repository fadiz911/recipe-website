# Recipe Management System

![recipe image](recipeImage.png)

A full-stack web application for managing recipes with user authentication, favorites, meal planning, and more.

## Features

- 🔐 User authentication and registration
- 📝 Recipe creation and management
- ❤️ Favorite recipes system
- 🍽️ Meal planning
- 👨‍👩‍👧‍👦 Family recipes
- 🔍 Recipe search and filtering
- 📱 Responsive design
- 🔒 Secure HTTPS frontend with HTTP backend

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MySQL** database
- **HTTPS** server on port 3000 (localhost)
- **Session-based authentication**

### Frontend
- **Vue.js 3** with Composition API
- **Vue Router** for navigation
- **Vuex** for state management
- **Tailwind CSS** for styling
- **Axios** for API communication
- **HTTPS** server on port 443

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL database
- OpenSSL (for SSL certificates)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd assignment_3
   ```

2. **Install backend dependencies**
   ```bash
   cd assignment3_2-backend-main
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../assignment-3-3-frontend
   npm install
   ```

4. **Set up the database**
   ```bash
   cd ../assignment3_2-backend-main
   # Import the schema from sql scripts/schema.sql
   mysql -u your_username -p your_database < "sql scripts/schema.sql"
   ```

5. **Create environment file**
   ```bash
   cd assignment3_2-backend-main
   # Create .env file with your database credentials
   echo "DB_HOST=your_database_host" > .env
   echo "DB_USER=your_database_user" >> .env
   echo "DB_PASSWORD=your_database_password" >> .env
   echo "DB_NAME=your_database_name" >> .env
   echo "SPOONACULAR_API_KEY=your_spoonacular_api_key" >> .env
   echo "SESSION_SECRET=your_session_secret" >> .env
   ```

6. **Generate SSL certificates**
   ```bash
   # Generate private key
   openssl genrsa -out privkey.pem 2048
   
   # Generate self-signed certificate
   openssl req -new -x509 -key privkey.pem -out fullchain.pem -days 365 -subj "/C=IL/ST=Israel/L=Beer Sheva/O=BGU/CN=fad-ath.cs.bgu.ac.il"
   
   # Copy to backend directory
   cp privkey.pem assignment3_2-backend-main/
   cp fullchain.pem assignment3_2-backend-main/
   
   # Copy to frontend directory
   cp privkey.pem assignment-3-3-frontend/
   cp fullchain.pem assignment-3-3-frontend/
   ```

7. **Start the backend**
   ```bash
   cd assignment3_2-backend-main
   node server_connection.js
   ```

8. **Start the frontend** (in a new terminal)
   ```bash
   cd assignment-3-3-frontend
   npm run serve
   ```

The application will be available at:
- **Backend API**: `https://localhost:3000/api/*`
- **Frontend Website**: `https://fad-ath.cs.bgu.ac.il`

## Development

### Backend Development
```bash
cd assignment3_2-backend-main
node server_connection.js
```

### Frontend Development
```bash
cd assignment-3-3-frontend
npm run serve
```

## Security Features

- ✅ Both backend and frontend on HTTPS with SSL certificates
- ✅ Secure session cookies
- ✅ Security headers (HSTS, XSS protection, etc.)
- ✅ CORS properly configured for cross-origin requests
- ✅ SameSite cookie policy

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/:id` - Get recipe by ID
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/search` - Search recipes

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/profile/favorites` - Get user favorites
- `POST /api/users/profile/favorites` - Add favorite recipe
- `DELETE /api/users/profile/favorites` - Remove favorite recipe

### Family Recipes
- `GET /api/users/:username/family-recipes` - Get family recipes
- `POST /api/users/:username/family-recipes` - Add family recipe

### Meal Planning
- `GET /api/meal-plan` - Get meal plan
- `POST /api/meal-plan` - Add to meal plan
- `DELETE /api/meal-plan` - Remove from meal plan

## Project Structure

```
assignment_3/
├── assignment3_2-backend-main/     # Backend server (HTTPS port 3000)
│   ├── routes/                     # API routes
│   ├── sql scripts/               # Database schema
│   ├── main.js                    # Express app setup
│   ├── server_connection.js       # HTTPS server setup
│   ├── privkey.pem                # SSL private key
│   └── fullchain.pem              # SSL certificate
├── assignment-3-3-frontend/       # Frontend Vue app (HTTPS port 443)
│   ├── src/
│   │   ├── components/           # Vue components
│   │   ├── pages/               # Page components
│   │   ├── services/            # API services
│   │   └── store/               # Vuex store
│   ├── privkey.pem              # SSL private key
│   ├── fullchain.pem            # SSL certificate
│   └── public/                  # Static assets
└── README.md                    # This file
```

## Troubleshooting

### SSL Certificate Issues
- Make sure `privkey.pem` and `fullchain.pem` exist in both backend and frontend directories
- For development, use the provided OpenSSL commands
- For production, use Let's Encrypt or your domain provider's certificates

### Database Connection Issues
- Check MySQL service is running
- Verify database credentials in your `.env` file
- Ensure the database schema is imported

### Port Issues
- Backend runs on port 3000 (HTTPS)
- Frontend runs on port 443 (HTTPS) - requires elevated privileges
- Make sure no other services are using these ports

### Frontend Build Issues
- Make sure all dependencies are installed
- Check Node.js version compatibility
- Clear npm cache if needed: `npm cache clean --force`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes. 
