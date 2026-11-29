export function projetoCreateValidate(request, response, next) {
  const { nome, imagem, descricao, tecnologias, categoria, url_do_projeto } =
    request.body ?? {};

  if (typeof nome !== "string" || nome.trim().length === 0) {
    return response
      .status(400)
      .json({ error: "O nome do projeto é obrigatório e deve ser uma string" });
  }

  if (
    typeof imagem !== "string" ||
    imagem.trim().length === 0 ||
    imagem.trim().length > 500
  ) {
    return response.status(400).json({
      error: "A imagem deve ser uma URL entre 1 e 500 caracteres",
    });
  }

 
  if (typeof descricao !== "string" || descricao.trim().length === 0) {
    return response
      .status(400)
      .json({ error: "A descrição é obrigatória e deve ser uma string" });
  }

  if (
    typeof categoria !== "string" ||
    categoria.trim().length === 0 ||
    (categoria !== "Frontend" &&
      categoria !== "Back-end" &&
      categoria !== "FullStack")
  ) {
    return response
      .status(400)
      .json({
        error:
          "A categoria é obrigatória e deve ser uma das opções: Frontend, Back-end ou FullStack",
      });
  }

  if (typeof tecnologias !== "string" || tecnologias.trim().length === 0) {
    return response
      .status(400)
      .json({ error: "As tecnologias devem ser uma string" });
  }

  if (
    typeof url_do_projeto !== "string" ||
    url_do_projeto.trim().length === 0
  ) {
    return response
      .status(400)
      .json({ error: "A URL do projeto é obrigatória e deve ser uma string" });
  }
  try {
    const projetoUrl = new URL(url_do_projeto.trim());

    if (!["http:", "https:"].includes(projetoUrl.protocol)) {
      throw new Error("Protocolo inválido");
    }
  } catch {
    return response
      .status(400)
      .json({
        error: "A URL do projeto é obrigatória e deve ser uma string válida",
      });
  }

  request.body.nome = nome.trim();
  request.body.imagem = imagem.trim();
  request.body.descricao = descricao.trim();
  request.body.tecnologias = tecnologias.trim();
  request.body.categoria = categoria.trim();
  request.body.url_do_projeto = url_do_projeto.trim();

  next();
}
