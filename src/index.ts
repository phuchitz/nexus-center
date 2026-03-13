import express from 'express';
import type { Express } from 'express';
import helmet from 'helmet';
import { json } from 'body-parser';
import connectDB from "./config/db";
import authRoutes from './routes/auth';



const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json());

// Connect DB
connectDB();

// Use Auth Routes
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to Nexus!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
