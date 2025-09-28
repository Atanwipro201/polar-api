//dependecies express,body-parser,ejs,bcrypt
import express, { urlencoded } from "express";
import bodyParser from "body-parser";
import pg from "pg";
import env from "dotenv";
import googleAuth from "passport-google-oauth20";
import passport from "passport";
// passport
const GoogleStrategy = googleAuth.Strategy;
env.config();
//declaring needed constants
const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PSWD,
  port: process.env.DB_PORT,
  ssl: {
    rejectUnauthorized: false,
  },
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
  res.render("index"); // Do NOT add ".ejs" extension
});
app.get("/db", (req, res) => {
  db.query("SELECT * FROM users");
  //make a query to the db, btw remember to create a new table, im to lazy to think abt it but if i do ill send a msg trough discord
});
///passport template stuff
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT,
      clientSecret: process.env.GOOGLE_SECRET,
      callbackURL: "http://www.example.com/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, cb) {
      User.findOrCreate({ googleId: profile.id }, function (err, user) {
        return cb(err, user);
      });
    }
  )
);
// end passport strategy
//start listening for requests
app.listen(port, (err) => {
  console.log("its freezing at coordenates/port:", port);
});
/* 
--coment section--





*/
