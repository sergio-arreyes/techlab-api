import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';

import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';
import { authentication } from './src/middlewares/authentication.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRouter);
app.use('/api', authentication, productsRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Recurso no encontrado o ruta inválida' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

export default app;