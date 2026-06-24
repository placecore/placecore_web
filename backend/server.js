import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import demoRoutes from './routes/demoRoutes.js';

dotenv.config();

const app = express();

// --- FIXED CORS CONFIGURATION ---
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'https://placecore-web.vercel.app',
    'https://placecore.in',        // <-- add this
    'https://www.placecore.in'     // <-- optional if you serve with www
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
};

  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
};

app.use(helmet());
app.use(cors(corsOptions)); // Apply options here
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/demo', demoRoutes);

app.get('/', (req, res) => {
  res.send('PlaceCore API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
