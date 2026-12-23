import express from 'express';
import product from './product.json';
import cors from 'cors';
import fs from 'fs';
const app = express();
//cors:cross origin resource sharing(send data into different parts)
app.use(cors());
app.use(express.json());
//get product
app.get("/products",(req,res)=>{
     const data=fs.readFile("product.json");
     const products=json.parse(data);
     res.json(products);
});
//update product
app.post("api/products",()=>{
    const data=fs.readFile("products.json","utf-8");
    const products=json.parse(data);
    const newProduct={
        id:products.length+1,
        name:req.body.name,
        price:req.body.price
    }
});
products.push(newProduct);
fs.writeFile("product.json",json.stringify(newProduct));
app.listen(5000,()=>{
    console.log("server is running on port 5000");
})