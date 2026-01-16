// Classe Parquimetro
class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcularTempoETroco() {
        if (this.valor < 1) {
            return {
                erro: true,
                mensagem: "❌ Valor insuficiente"
            };
        }

        let tempo;
        let valorBase;

        if (this.valor >= 3) {
            tempo = 120;
            valorBase = 3;
        } else if (this.valor >= 2) {
            tempo = 60;
            valorBase = 2;
        } else {
            tempo = 30;
            valorBase = 1;
        }

        let troco = this.valor - valorBase;

        return {
            erro: false,
            tempo: tempo,
            troco: troco.toFixed(2)
        };
    }
}

// Código da interface
document.getElementById("calcular").addEventListener("click", function () {
    const valorInput = document.getElementById("valor").value;
    const resultado = document.getElementById("resultado");

    if (valorInput === "") {
        resultado.textContent = "⚠️ Digite um valor.";
        return;
    }

    const valor = Number(valorInput);

    if (isNaN(valor)) {
        resultado.textContent = "⚠️ Valor inválido.";
        return;
    }

    const parquimetro = new Parquimetro(valor);
    const retorno = parquimetro.calcularTempoETroco();

    if (retorno.erro) {
        resultado.textContent = retorno.mensagem;
    } else {
        resultado.innerHTML = `
            ⏱ Tempo: ${retorno.tempo} minutos<br>
            💰 Troco: R$ ${retorno.troco}
        `;
    }
});
