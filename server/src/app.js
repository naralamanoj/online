const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const hpp = require('hpp');

// Middleware & Config
const corsOptions = require('./config/cors');
const loggerMiddleware = require('./middleware/logger');
const { apiLimiter, authLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/error');

// Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Security Headers
app.use(helmet());

// CORS Setup
app.use(cors(corsOptions));

// Request Logger
app.use(loggerMiddleware());

// Body Parsers & Cookie Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Gzip Compression
app.use(compression());

// Prevent HTTP Parameter Pollution
app.use(hpp());

// Apply rate limiting
app.use('/api', apiLimiter);
app.use('/api/v1/auth/login', authLimiter);
app.use('/api/v1/auth/register', authLimiter);

// Welcome/Status Page
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; padding: 40px; text-align: center; background: #0b0f19; color: white; min-height: 100vh;">
      <h1 style="color: #6366f1;">ShopVerse API Gateway</h1>
      <p style="color: #94a3b8;">The enterprise backend is currently running in ${process.env.NODE_ENV || 'development'} mode.</p>
      <div style="margin-top: 20px; padding: 20px; background: #151c2c; border-radius: 12px; display: inline-block; border: 1px solid #1e293b;">
        <p><strong>Health Status:</strong> <span style="color: #10b981;">Online</span></p>
        <p><strong>API Version:</strong> v1</p>
        <p><strong>Uptime:</strong> ${Math.floor(process.uptime())}s</p>
      </div>
      <p style="margin-top: 20px;"><a href="/api/v1/products" style="color: #6366f1;">Browse Products API →</a></p>
    </div>
  `);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Mounting API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/admin', adminRoutes);

// Catch 404 Routes
app.use('*', (req, res, next) => {
  const err = new Error(`Route ${req.originalUrl} not found`);
  err.statusCode = 404;
  next(err);
});

// Global Error Handler Middleware
app.use(errorHandler);

module.exports = app;
