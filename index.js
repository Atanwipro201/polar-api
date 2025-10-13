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
const port = process.env.PORT;
const app = express();
//connections
db.connect();
//middleware set up
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
//default get route for documentation abt the api
app.get("/", async (req, res) => {
  const response = await db.query("SELECT * FROM users");

  app.render("index", { db: response.rows });
});
app.get("/db", (req, res) => {
  //make a query to the db, btw remember to create a new table, im to lazy to think abt it but if i do ill send a msg trough discord
  db.query(
    "CREATE TABLE users (id SERIAL PRIMARY KEY,name VARCHAR(12),username TEXT,pswd TEXT,mail TEXT);CREATE TABLE orders01 (id SERIAL PRIMARY KEY,personId INT REFERENCES users(id));CREATE TABLE products01 (id SERIAL PRIMARY KEY,name VARCHAR(20),price MONEY,ingredients TEXT[]);CREATE TABLE order_products01 (order_id INT REFERENCES orders01(id),product_id INT REFERENCES products01(id),quantity INT DEFAULT 1,PRIMARY KEY (order_id, product_id));"
  );
});

//start listening for requests
app.listen(port, (err) => {
  console.log("its freezing at coordenates/port:", port);
});
/* 
--coment section--





*/
