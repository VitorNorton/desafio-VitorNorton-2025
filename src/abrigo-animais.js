class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    const brinquedosValidos = new Set([
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ]);

    const p1 = brinquedosPessoa1.split(",");
    const p2 = brinquedosPessoa2.split(",");
    const ordem = ordemAnimais.split(",");

    const temDuplicado = (arr) => new Set(arr).size !== arr.length;

    // Validações
    if (temDuplicado(p1) || temDuplicado(p2)) {
      return { erro: "Brinquedo inválido" };
    }
    if ([...p1, ...p2].some((b) => !brinquedosValidos.has(b))) {
      return { erro: "Brinquedo inválido" };
    }
    if (temDuplicado(ordem) || ordem.some((a) => !animais[a])) {
      return { erro: "Animal inválido" };
    }

    // Verifica sequência de brinquedos
    function contemSequencia(listaPessoa, listaAnimal) {
      let i = 0;
      for (const brinquedo of listaPessoa) {
        if (brinquedo === listaAnimal[i]) {
          i++;
          if (i === listaAnimal.length) return true;
        }
      }
      return false;
    }

    let adotadosPorPessoa = { 1: [], 2: [] };
    let resultados = [];

    for (const nome of ordem) {
      const { tipo, brinquedos } = animais[nome];

      let p1Pode = contemSequencia(p1, brinquedos);
      let p2Pode = contemSequencia(p2, brinquedos);

      // Regra especial
      if (nome === "Loco") {
        p1Pode = p1.length > 0;
        p2Pode = p2.length > 0;
      }

      // Limite de animais por pessoa
      if (adotadosPorPessoa[1].length >= 3) p1Pode = false;
      if (adotadosPorPessoa[2].length >= 3) p2Pode = false;

      let destino = "abrigo";
      if (p1Pode && !p2Pode) destino = "pessoa 1";
      else if (!p1Pode && p2Pode) destino = "pessoa 2";
      else if (p1Pode && p2Pode) destino = "abrigo";

      if (nome === "Loco") {
        if (destino === "pessoa 1" && adotadosPorPessoa[1].length === 0)
          destino = "abrigo";
        if (destino === "pessoa 2" && adotadosPorPessoa[2].length === 0)
          destino = "abrigo";
      }

      if (destino === "pessoa 1") adotadosPorPessoa[1].push(nome);
      if (destino === "pessoa 2") adotadosPorPessoa[2].push(nome);

      resultados.push(`${nome} - ${destino}`);
    }

    resultados.sort((a, b) => a.localeCompare(b));

    return { lista: resultados };
  }
}

export { AbrigoAnimais };
