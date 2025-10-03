const express = require("express");
const database = require("./config/db.js");
const cors = require("cors");
const PORT = 3000;
const app = express();

const route = require("./route/route.js");
const bodyParser = require("body-parser");

// Middelware
app.use(cors());
app.use(bodyParser.json());

app.use("/api", route);
app.listen(PORT, () => {
  console.log(`Server Started is ${PORT}`);
});
