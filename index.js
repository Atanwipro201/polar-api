//dependecies express,body-parser,ejs,bcrypt
import express, { urlencoded } from "express";
import bodyParser from "body-parser";
import pg from "pg";
import env from "dotenv";
env.config();
//declaring needed constants
const db = new pg.Client({
  user: "avnadmin",
  host: "polar-orders-api-polar-orders-api.j.aivencloud.com",
  database: "defaultdb",
  password: process.env.DB_PSWD,
  port: process.env.DB_PORT,
});
const port = process.env.PORT;
const app = express();
//connections
db.connect();
//middleware set up
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
//start listening for requests
app.listen(port, (err) => {
  console.log("its freezing at coordenates/port:", port);
});
