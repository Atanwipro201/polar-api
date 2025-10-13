//dependecies express,body-parser,ejs,bcrypt
import express, { urlencoded } from "express";
import bodyParser from "body-parser";
import pg from "pg";
import env from "dotenv";

env.config();
//declaring needed constants
const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PSWD,
  port: process.env.DB_PORT,
});
const port = 3000;
const app = express();
//connections

db.connect();
//middleware set up
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
//default get route for documentation abt the api
app.get("/", (req, res) => {
  app.send("info.html");
});
//to see the users that are signed up or really to see if the db is working
app.get("/users", async (req, res) => {
  const response = await db.query("SELECT * FROM users");
  app.render("index", { db: response.rows });
});
//i usually send db comands in this link
app.get("/db", (req, res) => {
  res.sendStatus(200);
  //put the command before the response ;) just remember
});

//start listening for requests
app.listen(port, (err) => {
  console.log("its freezing at coordenates/port:", port);
});
/* 
--coment section--
looks like gpt made most of this...
this will be for talking directly with the db with this api




*/
