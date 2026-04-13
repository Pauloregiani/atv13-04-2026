import express from 'express';
import cors from 'cors';
import ProdutosRoutes from './routes/product.routes.js'
import errorHandler from './middlewares/errorHandler.js'; 
import categoriasRoutes from './routes/category.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/categorias', categoriasRoutes)

// http:localhost:300/produtos
app.use("/produtos", ProdutosRoutes);

app.use("/categoria", categoriasRoutes)

app.use(errorHandler)

export default app;
