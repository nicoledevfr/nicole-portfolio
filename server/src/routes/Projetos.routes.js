import express from "express";
import { projetoCreateValidate } from "../middlewares/Projetos/projetoCreateValidate.js";
import { ProjetoEntity } from "../entidades/ProjetoEntity.js";
import {
  CREATED_STATUS,
  INTERNAL_SERVER_STATUS,
  NOT_FOUND_STATUS,
  BAD_REQUEST_STATUS,
  OK_STATUS,
} from "../constants/server.js";
import { AppDataSource } from "../config/database.js";
import { requireAdminApiKey } from "../middlewares/requireAdminApiKey.js";

const routesProjetos = express.Router();

routesProjetos.post(
  "/api/projetos",
  requireAdminApiKey,
  projetoCreateValidate,
  async (request, response) => {
    try {
      const {
        nome,
        imagem,
        descricao,
        tecnologias,
        categoria,
        url_do_projeto,
      } = request.body;

      const projetoRepository = AppDataSource.getRepository(ProjetoEntity);
      const novoProjeto = projetoRepository.create({
        nome,
        imagem,
        descricao,
        categoria,
        tecnologias,
        url_do_projeto,
      });
      await projetoRepository.save(novoProjeto);

      return response.status(CREATED_STATUS).json({ novoProjeto });
    } catch (error) {
      console.error("Erro ao criar projeto:", error);
      return response.status(INTERNAL_SERVER_STATUS).json({
        error:
          process.env.NODE_ENV === "development"
            ? error.message
            : "Erro interno ao criar projeto",
      });
    }
  },
);

routesProjetos.get("/api/projetos", async (request, response) => {
  try {
    const projetoRepository = AppDataSource.getRepository(ProjetoEntity);
    const projetos = await projetoRepository.find();
    return response.status(OK_STATUS).json({ projetos });
  } catch (error) {
    console.error("Erro ao buscar projetos:", error);
    return response.status(INTERNAL_SERVER_STATUS).json({
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : "Erro interno ao buscar projetos",
    });
  }
});

routesProjetos.delete(
  "/api/projetos/:id",
  requireAdminApiKey,
  async (request, response) => {
    try {
      const id = Number(request.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return response.status(BAD_REQUEST_STATUS).json({
          error: "ID do projeto inválido",
        });
      }

      const projetoRepository = AppDataSource.getRepository(ProjetoEntity);
      const projeto = await projetoRepository.findOneBy({ id });

      if (!projeto) {
        return response
          .status(NOT_FOUND_STATUS)
          .json({ error: "Projeto não encontrado" });
      }

      await projetoRepository.remove(projeto);

      return response
        .status(OK_STATUS)
        .json({ message: "Projeto removido com sucesso." });
    } catch (error) {
      console.error("Erro ao remover projeto:", error);
      return response.status(INTERNAL_SERVER_STATUS).json({
        error:
          process.env.NODE_ENV === "development"
            ? error.message
            : "Erro interno ao remover projeto",
      });
    }
  },
);

export default routesProjetos;
