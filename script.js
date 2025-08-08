let divElemento = document.querySelector("div"),
  tabelaElemento = document.querySelector("table");



// Game recebe objeto
let Game = {
  // Start é o método de inicialização
  start() {
    // Tabuleuiro 3x3
    this.field = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];

    // Definir jogador inicial como x
    this.currentPlayer = "X";

    // Definir que o jogo ainda não acabou
    this.isFinished = false;

    this.round = 0;

    this.render();
  }, // metodo start finalizado

  nextPlayer() {
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
  },

  setField(linha, coluna) {
    if (!this.isFinished && this.field[linha][coluna] === "") {
      this.field[linha][coluna] = this.currentPlayer;

      this.nextPlayer();

      this.round++;

      this.render();
    }
  },

  // verificação
  isGameOver() {
    console.clear();
    let field = this.field;
    let colunasList = [[], [], []];

    // verifica linhas e adiciona na lista de colunas
    for (i = 0; i < field.length; i++) {
      for (let l of field) {
        colunasList[i].push(l[i]);
        if (l.every((elemento) => elemento === "X")) {
          return "X";
        }

        if (l.every((elemento) => elemento === "O")) {
          return "O";
        }
      }
    }
    // verifica colunas
    for (let c of colunasList) {
      if (c.every((elemento) => elemento === "X")) {
        return "X";
      }

      if (c.every((elemento) => elemento === "O")) {
        return "O";
      }
    }

    // verifica diagonais (principal e secundaria)
    if (
      field[0][0] !== "" &&
      field[0][0] === field[1][1] &&
      field[1][1] === field[2][2]
    ) {
      return field[0][0];
    }

    if (
      field[0][2] !== "" &&
      field[0][2] === field[1][1] &&
      field[1][1] === field[2][0]
    ) {
      return field[0][2];
    }

    // verifica se empatou
    if (this.round === 9) {
      return "Velha";
    }
  },

  render() {
    let ganhador = this.isGameOver();

    if (ganhador === "X" || ganhador === "O"){
        divElemento.textContent = `Ganhador: ${ganhador}`
    }
    else if (ganhador === "Velha"){
        divElemento.textContent = "Deu velha"
    }
    else{
        divElemento.textContent = `Jogador atual: ${this.currentPlayer}`
    }

    if (ganhador) {
      this.isFinished = true;
    }

    let template = "";
    this.field.forEach((linha, linhaIndex) => {
      template += "<tr>";
      linha.forEach((coluna, colunaIndex) => {
        if (coluna === ''){
            template += `<td style="cursor: pointer;" onclick="Game.setField(${linhaIndex},${colunaIndex})">${coluna}</td>`;
        } else {
            template += `<td style="cursor: default; font-size: 60px;" onclick="Game.setField(${linhaIndex},${colunaIndex})">${coluna}</td>`;
        }
      });
      template += "</tr>";
    });

    tabelaElemento.innerHTML = template;
  },
};

Game.start();
