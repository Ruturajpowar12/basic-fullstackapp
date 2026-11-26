import express, { json } from "express";
import dotenv from "dotenv";
import cors from "cors";

const app = express();
dotenv.config();

app.use(cors()); // Allows requests from any origin
app.use(json());
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("<h1>this is home page </h1>");
});

app.get("/api/students", (req, res) => {
  const studentCards = [
    {
      name: "Aarav Sharma",
      img: "https://i.pravatar.cc/300?img=11",
      rollno: 1,
    },
    {
      name: "Diya Nair",
      img: "https://i.pravatar.cc/300?img=5",
      rollno: 2,
    },
    {
      name: "Rohan Verma",
      img: "https://i.pravatar.cc/300?img=12",
      rollno: 3,
    },
    {
      name: "Ananya Iyer",
      img: "https://i.pravatar.cc/300?img=9",
      rollno: 4,
    },
    {
      name: "Kabir Malhotra",
      img: "https://i.pravatar.cc/300?img=14",
      rollno: 5,
    },
    {
      name: "Meera Krishnan",
      img: "https://i.pravatar.cc/300?img=16",
      rollno: 6,
    },
    {
      name: "Vikramaditya Rao",
      img: "https://i.pravatar.cc/300?img=15",
      rollno: 7,
    },
    {
      name: "Sneha Kulkarni",
      img: "https://i.pravatar.cc/300?img=20",
      rollno: 8,
    },
    {
      name: "Arjun Desai",
      img: "https://i.pravatar.cc/300?img=13",
      rollno: 9,
    },
    {
      name: "Nandini Joshi",
      img: "https://i.pravatar.cc/300?img=24",
      rollno: 10,
    },
  ];

  res.json(studentCards);
});

app.listen(PORT, () => {
  console.log(`Server run at http://localhost:${PORT}`);
});
