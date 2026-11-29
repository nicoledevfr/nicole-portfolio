import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routesProjetos from "./routes/Projetos.routes.js";
import { AppDataSource } from "./config/database.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 8888;


app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);
app.use(express.json());


// Rotas

app.use(routesProjetos);

// Rota de health check
app.get("/health", (request, response) => {
  response.status(200).json({ status: "Server is running" });
});

// Middleware de erro 404
app.use((request, response) => {
  response.status(404).json({ error: "Rota não encontrada" });
});


try {
  await AppDataSource.initialize();
  app.listen(PORT, () => {
    console.log("Servidor rodando");
  });
} catch (error) {
  console.log("Erro ao conectar com o banco de dados", error);
}

