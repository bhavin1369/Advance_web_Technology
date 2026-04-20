const express=require('express');
const cors=require('cors');
const app=express();
const productRoute=require('./src/routes/product.route');
const error=require('./src/utils/errors');
const port=3000;
//middlewear
app.use(express.json());
app.use(error.errorHandler);
app.use('/product',productRoute);
app.use(cors())
app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});