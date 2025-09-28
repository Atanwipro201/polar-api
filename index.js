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
  password: "AVNS_QaO4qkqsaxZIYoVQmL5",
  port: 10223,
});
const port = process.env.PORT;
const app = express();
//connections
db.connect();
//middleware set up
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
//default get route for documentation abt the api
app.get("/", (req, res) => {
  app.render("index.ejs");
});
app.get("/db", (req, res) => {
  db.query("SELECT * FROM users");
  //make a query to the db, btw remember to create a new table, im to lazy to think abt it but if i do ill send a msg trough discord
});
///

//start listening for requests
app.listen(port, (err) => {
  console.log("its freezing at coordenates/port:", port);
});
/* 
--coment section--





*/
