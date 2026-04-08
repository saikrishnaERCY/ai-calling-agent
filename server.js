const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.post("/voice", (req, res) => {
  console.log("Incoming call hit /voice");

  const response = `
<Response>
    <Say>Hello Sai here. This is a test call working properly.</Say>
</Response>
`;

  res.set("Content-Type", "text/xml");
  res.send(response);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));