class AbrigoAnimais {
  constructor() {
    this.animaisInfo = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.brinquedosValidos = new Set([
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ]);
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const brinquedos1 = this.processarBrinquedos(brinquedosPessoa1);
      const brinquedos2 = this.processarBrinquedos(brinquedosPessoa2);
      const animais = this.processarAnimais(ordemAnimais);

      const contadorPessoa1 = { count: 0 };
      const contadorPessoa2 = { count: 0 };

      const resultados = [];

      for (const animalNome of animais) {
        const animal = this.animaisInfo[animalNome];

        const podePessoa1 = this.podeAdotar(
          animal,
          brinquedos1,
          contadorPessoa1,
          1
        );
        const podePessoa2 = this.podeAdotar(
          animal,
          brinquedos2,
          contadorPessoa2,
          2
        );

        let resultadoAnimal;

        if (podePessoa1 && podePessoa2) {
          resultadoAnimal = `${animalNome} - abrigo`;
        } else if (animalNome === "Loco") {
          resultadoAnimal = this.processarLoco(
            animal,
            brinquedos1,
            brinquedos2,
            contadorPessoa1,
            contadorPessoa2,
            resultados
          );
        } else if (podePessoa1) {
          contadorPessoa1.count++;
          resultadoAnimal = `${animalNome} - pessoa 1`;
        } else if (podePessoa2) {
          contadorPessoa2.count++;
          resultadoAnimal = `${animalNome} - pessoa 2`;
        } else {
          resultadoAnimal = `${animalNome} - abrigo`;
        }

        resultados.push(resultadoAnimal);
      }

      resultados.sort();

      return { lista: resultados };
    } catch (error) {
      return { erro: error.message };
    }
  }

  processarBrinquedos(brinquedosString) {
    if (!brinquedosString) return [];

    const brinquedos = brinquedosString
      .split(",")
      .map((b) => b.trim().toUpperCase());

    const seen = new Set();
    for (const brinquedo of brinquedos) {
      if (seen.has(brinquedo)) {
        throw new Error("Brinquedo inválido");
      }
      seen.add(brinquedo);

      if (!this.brinquedosValidos.has(brinquedo)) {
        throw new Error("Brinquedo inválido");
      }
    }
    return brinquedos;
  }

  processarAnimais(animaisString) {
    if (!animaisString) return [];

    const animais = animaisString.split(",").map((a) => a.trim());

    const seen = new Set();
    for (const animal of animais) {
      if (seen.has(animal)) {
        throw new Error("Animal inválido");
      }
      seen.add(animal);

      if (!this.animaisInfo[animal]) {
        throw new Error("Animal inválido");
      }
    }
    return animais;
  }

  podeAdotar(animal, brinquedosPessoa, contador, pessoaNumero) {
    if (contador.count >= 3) {
      return false;
    }

    if (animal.nome === "Loco") {
      return false;
    }

    if (animal.tipo === "gato") {
      return this.temBrinquedosExatosNaOrdem(
        animal.brinquedos,
        brinquedosPessoa
      );
    }
    return this.temBrinquedosNaOrdem(animal.brinquedos, brinquedosPessoa);
  }

  temBrinquedosExatosNaOrdem(brinquedosAnimal, brinquedosPessoa) {
    let animalIndex = 0;
    for (
      let i = 0;
      i < brinquedosPessoa.length && animalIndex < brinquedosAnimal.length;
      i++
    ) {
      if (brinquedosPessoa[i] === brinquedosAnimal[animalIndex]) {
        animalIndex++;
      }
    }
    return animalIndex === brinquedosAnimal.length;
  }

  temBrinquedosNaOrdem(brinquedosAnimal, brinquedosPessoa) {
    let animalIndex = 0;
    for (const brinquedo of brinquedosPessoa) {
      if (
        animalIndex < brinquedosAnimal.length &&
        brinquedo === brinquedosAnimal[animalIndex]
      ) {
        animalIndex++;
      }
    }

    return animalIndex === brinquedosAnimal.length;
  }

  processarLoco(
    animal,
    brinquedos1,
    brinquedos2,
    contador1,
    contador2,
    resultadosExistentes
  ) {
    const temCompanhia = resultadosExistentes.some(
      (resultado) =>
        !resultado.endsWith("abrigo") && !resultado.includes("Loco")
    );

    if (!temCompanhia) {
      return "Loco - abrigo";
    }

    const pessoa1TemBrinquedos =
      this.temTodosBrinquedos(animal.brinquedos, brinquedos1) &&
      contador1.count < 3;
    const pessoa2TemBrinquedos =
      this.temTodosBrinquedos(animal.brinquedos, brinquedos2) &&
      contador2.count < 3;

    if (pessoa1TemBrinquedos && pessoa2TemBrinquedos) {
      return "Loco - abrigo";
    } else if (pessoa1TemBrinquedos) {
      contador1.count++;
      return "Loco - pessoa 1";
    } else if (pessoa2TemBrinquedos) {
      contador2.count++;
      return "Loco - pessoa 2";
    } else {
      return "Loco - abrigo";
    }
  }

  temTodosBrinquedos(brinquedosNecessarios, brinquedosPessoa) {
    const brinquedosSet = new Set(brinquedosPessoa);
    return brinquedosNecessarios.every((brinquedo) =>
      brinquedosSet.has(brinquedo)
    );
  }
}

export { AbrigoAnimais };
