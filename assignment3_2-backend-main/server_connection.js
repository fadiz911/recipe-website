var path = require("path");
var app = require('./main');
var https = require('https');
var http = require('http');
var fs = require('fs');

// Check if SSL certificates exist
var hasKey = fs.existsSync(path.join(__dirname, "privkey.pem"));
var hasCert = fs.existsSync(path.join(__dirname, "fullchain.pem"));

/**
 * Get port from environment and store in Express.
 */
var port = normalizePort(process.env.PORT || '3000');

app.set('port', port);

/**
 * Create HTTPS server.
 */
var server;
var isHttps = false;
if (hasKey && hasCert) {
  var httpsOptions = {
    key: fs.readFileSync(path.join(__dirname, "privkey.pem")),
    cert: fs.readFileSync(path.join(__dirname, "fullchain.pem")),
  };
  server = https.createServer(httpsOptions, app);
  isHttps = true;
} else {
  console.warn('SSL certificates not found. Falling back to HTTP for local development.');
  server = http.createServer(app);
}

/**
 * Listen on provided port, on all network interfaces.
 */
server.listen(port);
server.on('error', onError);
server.on('listening', onListening);

/**
 * Normalize a port into a number, string, or false.
 */
function normalizePort(val) {
  var port = parseInt(val, 10);

  if (isNaN(port)) {
    // named pipe
    return val;
  }

  if (port >= 0) {
    // port number
    return port;
  }

  return false;
}

/**
 * Event listener for HTTP server "error" event.
 */
function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }
  var bind = typeof port === 'string'
    ? 'Pipe ' + port
    : 'Port ' + port;
  // handle specific listen errors with friendly messages
  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' requires elevated privileges');
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(bind + ' is already in use');
      process.exit(1);
      break;
    default:
      throw error;
  }
}

/**
 * Event listener for HTTP server "listening" event.
 */
function onListening() {
  var addr = server.address();
  var bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
    if (isHttps) {
      console.log(`Backend server listening on https://localhost:${port}`);
      console.log(`API endpoints available at https://localhost:${port}/api/*`);
    } else {
      console.log(`Backend server listening on http://localhost:${port}`);
      console.log(`API endpoints available at http://localhost:${port}/api/*`);
    }
}
