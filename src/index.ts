import 'dotenv/config';
import express from 'express';
import type { Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { json } from 'body-parser';
import connectDB from "./config/db.js";
import authRoutes from './routes/auth.js';
import { notFoundHandler, globalErrorHandler } from './middlewares/errorHandler.js';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Validate essential environment variables
const requiredEnvVars = ['MONGO_URI', 'JWT_SECRET'];
for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
        console.error(`FATAL ERROR: ${envVar} is not defined in environment variables.`);
        process.exit(1);
    }
}

// Security Middleware
app.use(helmet());
app.use(cors());

// Parsing Middleware
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to Nexus!');
});

// Error Handling Middleware
app.use(notFoundHandler);
app.use(globalErrorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
