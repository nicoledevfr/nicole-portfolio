import { EntitySchema } from "typeorm";

export const ProjetoEntity = new EntitySchema({
  name: "Projeto",
  tableName: "projetos",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: "increment",
    },
    nome: {
      type: "varchar",
      length: 100,
      nullable: false,
    },
    imagem: {
      type: "varchar",
      length: 500,
      nullable: false,
    },
    descricao: {
      type: "text",
      nullable: false,
    },
    categoria: {
      type: "varchar",
      length: 50,
      nullable: false,
    },
    tecnologias: {
      type: "varchar",
      length: 200,
      nullable: false,
    },
    url_do_projeto: {
      type: "varchar",
      length: 200,
      nullable: false,
    },
    criado_em: {
      type: "timestamp with time zone",
      nullable: false,
      default: () => "CURRENT_TIMESTAMP",
    },
    atualizado_em: {
      type: "timestamp with time zone",
      nullable: false,
      default: () => "CURRENT_TIMESTAMP",
    },
  },
});