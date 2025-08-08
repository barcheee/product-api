import express from 'express';
import { productRouter } from './product/product.routes.js' ;
import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/bellezza_pura") // Cambia la URI si usas Atlas
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error("Error conectando a MongoDB:", err));
const app = express();

app.use(express.json())

app.use('/api/products', productRouter);

app.listen(3000, () => {
  console.log('Server runnning on http://localhost:3000/')
})
