//dependecies express,body-parser,ejs,bcrypt
import express, { urlencoded } from "express";
import bodyParser from "body-parser";
import pg from "pg";
import env from "dotenv";
import googleAuth from "passport-google-oauth20";
// passport
const GoogleStrategy = googleAuth.Strategy;
env.config();
//declaring needed constants
const db = new pg.Client({
  user: "avnadmin",
  host: "polar-orders-api-polar-orders-api.j.aivencloud.com",
  database: "defaultdb",
  password: "AVNS_QaO4qkqsaxZIYoVQmL5",
  port: 10223,
});
const port = 3000;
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
///passport template stuff
passport.use(
  new GoogleStrategy(
    {
      clientID: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
      callbackURL: "http://www.example.com/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, cb) {
      User.findOrCreate({ googleId: profile.id }, function (err, user) {
        return cb(err, user);
      });
    }
  )
);
// end passport
//start listening for requests
app.listen(port, (err) => {
  console.log("its freezing at coordenates/port:", port);
});
/* 
--coment section--





*/
