import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import demoRoutes from './routes/demoRoutes.js';
import { supabase } from './config/supabase.js';

// Load env vars
dotenv.config();

// Connect to database
const checkDbConnection = async () => {
  try {
    // We check if we can at least reach the Supabase Auth service
    const { error } = await supabase.auth.getSession();
    if (error) {
      throw error;
    }
    console.log('Supabase connected sucessfully');
  } catch (err) {
    console.error('Supabase connection error:', err.message);
  }
};

checkDbConnection();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Mount routers
app.use('/api/demo', demoRoutes);

app.get('/', (req, res) => {
  res.send('PlaceCore API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
