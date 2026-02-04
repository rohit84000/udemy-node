const express = require("express");

require("./db");

const tourRoutes = require('./routes/tourRoutes')


const User = require("./models/userModel");
const Tour = require("./models/tourModel")

const app = express();

app.use(express.json())


app.use('/api/tour', tourRoutes)



async function startServer() {
//   await User.create({ name: "Rohit", email: "rohit@test.com" });
  //   await Tour.create({name:'Manali', rating:3, price:30000})
  // console.log("Tour inserted");

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}

startServer();
