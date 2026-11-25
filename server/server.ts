import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import sequelize from "./sequelize";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to the Library");
});

async function start() {
  await sequelize.authenticate();
  console.log("Database connected");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

start().catch((error) => {
  console.error("Server failed to start:", error);
});