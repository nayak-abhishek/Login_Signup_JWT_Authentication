const mongoose = require('mongoose');
require('dotenv').config();
require('./Models/db'); // your DB connection
const User = require('./Models/User'); // your model

const seedUsers = async () => {
  try {
    await User.deleteMany(); // optional: clear old data

    const users = [
      {
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        password: "123456"
      },
      {
        name: "Amit Verma",
        email: "amit@gmail.com",
        password: "123456"
      },
      {
        name: "Priya Singh",
        email: "priya@gmail.com",
        password: "123456"
      },
      {
        name: "Neha Gupta",
        email: "neha@gmail.com",
        password: "123456"
      },
      {
        name: "Rohit Kumar",
        email: "rohit@gmail.com",
        password: "123456"
      }
    ];

    // await User.insertMany(users);

    console.log("✅ 5 users inserted");
    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedUsers();