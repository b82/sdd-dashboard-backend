import express from 'express';
import cors from 'cors';
import statsRoutes from './routes/statsRoutes';

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api', statsRoutes);

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});