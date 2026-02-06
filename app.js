const express = require("express");
const app = express();
const port = 3000;
const cookieParser = require("cookie-parser");
const web = require("./routes/web");
const connectdb = require("./db/connectdb");
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",//react app
  credentials: true
  })
);



connectdb();

app.use(express.json());
app.use(cookieParser());

app.use("/api", web);


app.listen(port, () => {
  console.log(`server start localhost:${port}`);
});
