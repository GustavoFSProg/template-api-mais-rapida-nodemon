import express from "express";
import { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
("");
const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json()); // Para analisar JSON

// Rota de exemplo
app.get("/", (req: Request, res: Response) => {
  res.send("Olá do TypeScript Express!");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando in http://localhost:${PORT}`);
});

export default app;
