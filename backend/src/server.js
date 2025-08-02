import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import {connect} from "./dbConnect.js";
import session from 'express-session';
import productsRoutes from "./routes/productsRoute.js";
import basketRoutes from "./routes/basketRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import novaRoutes from "./routes/novaRoutes.js";
import MongoStore from "connect-mongo";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

const app = express();
const PORT = 3007;

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


app.use(session({
  secret: process.env.SECRET_KEY,
  resave: false,
  saveUninitialized: true,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_CONNECT,
    collectionName: 'sessions',
  }),
  cookie: {
    secure: false,
    maxAge: 604800000 , // one week
  },
}));

app.use('/api',productsRoutes);
app.use('/api',basketRoutes);
app.use('/api',userRoutes);
app.use('/api', novaRoutes);
app.use('/api', orderRoutes);

app.get('/', (req, res) => {
  res.send('Server running!');
});

async function  runServer () {

  try {
    await connect();

    app.listen(PORT, () => {
      console.log("Server running on port: " + PORT);
    })
  }
  catch (error) {
    console.error(error);
  }
}


runServer();