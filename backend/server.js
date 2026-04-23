require(`dotenv`).config();
const express = require(`express`);
const cors = require(`cors`);
const connectdb = require(`./config/db`)
const foodroute = require(`./routes/foodroute`);
const userroute = require(`./routes/userroute`);
const cartroute = require(`./routes/cartroute`);
const orderroute = require(`./routes/orderroute`);

const app = express();
const port = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

connectdb();

app.use(`/api/food`,foodroute);
app.use(`/api`,userroute);
app.use(`/api/cart`,cartroute);
app.use(`/api/order`,orderroute);
app.use(`/image`,express.static("uploads"));

app.listen(port,()=>{
    console.log(`server is live at https://localhost:${port}`);
});