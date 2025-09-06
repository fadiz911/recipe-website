//#region imports and initial setup
require("dotenv").config();
const express = require("express");
const path = require("path");
const logger = require("morgan");
const session = require("client-sessions");
const cors = require("cors");

// Add error handling for DButils import
let DButils;
try {
  console.log('Loading DButils...');
  DButils = require("./routes/utils/DButils");
  console.log('DButils loaded successfully');
} catch (error) {
  console.error('Error loading DButils:', error);
  process.exit(1);
}

const app = express();

// Disable ETag generation globally to prevent 304 responses for JSON APIs
app.set('etag', false);

// Disable caching for all API responses
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// ✅ FIX: CORS must be BEFORE sessions
const corsConfig = {
  origin: [
    'http://localhost:8080', 
    'https://localhost:8080',
    'https://fad-ath.cs.bgu.ac.il',
    'https://fad-ath.cs.bgu.ac.il:443'
  ],   // allow both localhost and custom domain
  credentials: true,                // allow cookies across origins
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsConfig));
app.options("*", cors(corsConfig)); // handle preflight

// Logging and body parsers
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ✅ FIX: Session AFTER CORS + parsers
const isProduction = process.env.NODE_ENV === 'production';
app.use(
  session({
    cookieName: "session",
    secret: process.env.SESSION_SECRET || 'dev_session_secret',             
    duration: 24 * 60 * 60 * 1000,         // 24h session
    activeDuration: 1000 * 60 * 5,        
    cookie: {
      httpOnly: true,                      
      secure: isProduction,  // secure only in production
      path: '/',
      sameSite: isProduction ? 'strict' : 'lax'
    }
  })
);

// Static file serving
app.use(express.static(path.join(__dirname, "public")));

// Serve built Vue app files
const frontendDistPath = path.join(__dirname, "../assignment-3-3-frontend/dist");
app.use(express.static(frontendDistPath));

// Add security headers middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Serve index.html for all non-API routes (SPA routing)
app.get("*", function(req, res, next) {
  // Skip API routes
  if (req.path.startsWith('/api/')) {
    return next();
  }
  
  // Serve the Vue app's index.html for all other routes
  res.sendFile(path.join(frontendDistPath, "index.html"));
});

//#region Routes
const user = require("./routes/user");
const recipes = require("./routes/recipes");
const auth = require("./routes/auth");
const family = require("./routes/family");
const meal_plan = require("./routes/meal_plan");
//#endregion

// ✅ Session middleware to attach user_id
app.use(function (req, res, next) {
  if (req.session && req.session.user_id) {
    DButils.execQuery("SELECT user_id FROM users")
      .then((users) => {
        if (users.find((x) => x.user_id === req.session.user_id)) {
          req.user_id = req.session.user_id;
        }
        next();
      })
      .catch((error) => next());
  } else {
    next();
  }
});

// API alive check
app.get("/api/alive", (req, res) => res.send("I'm alive"));

// API routes
app.use("/api/users", user);
app.use("/api/recipes", recipes);
app.use("/api/auth", auth);
app.use("/api/family", family);
app.use("/api/meal-plan", meal_plan);

// Error handler
app.use(function (err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).send({ message: err.message, success: false });
});



module.exports = app;
