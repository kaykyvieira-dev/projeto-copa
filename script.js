/**
 * Mini-fábrica 1: Calcula o percentual de conclusão do álbum.
 */
function calcularPorcentagem(total, coladas) {
    if (total === 0) return 0; 
    let porcentagem = (coladas / total) * 100;
    return Number(porcentagem.toFixed(1)); 
}

/**
 * Mini-fábrica 2: Calcula quantas figurinhas faltam.
 */
function calcularFaltantes(total, coladas) {
    return total - coladas;
}

/**
 * Mini-fábrica 3 (Caixa Preta): Avalia o progresso e retorna a frase ideal.
 */
function gerarStatusMensagem(porcentagem) {
    if (porcentagem < 50) {
        return "⚽ O álbum está no início, bora trocar!";
    } else if (porcentagem >= 50 && porcentagem < 100) {
        return "✨ Falta pouco! Mais da metade já foi!";
    } else {
        return "🏆 ÁLBUM COMPLETO! Você é um mestre colecionador!";
    }
}

function calcularCustoEstimado(faltantes) {
    return faltantes * 1.00;
}

/**
 * Função Principal: Disparada pelo clique do botão.
 * Lê a tela, gerencia o fluxo de dados e atualiza o painel.
 */
function atualizarPainel() {
    // Captura de dados e conversão obrigatória usando Number()
    let total = Number(document.getElementById("totalAlbum").value);
    let coladas = Number(document.getElementById("figurinhasColadas").value);
    let repetidas = Number(document.getElementById("figurinhasRepetidas").value);
    
    // Pequena validação de consistência de dados
    if (coladas > total) {
        alert("Atenção: Figurinhas coladas não podem ser maiores que o total do álbum!");
        return;
    }

    // Processamento dos dados acionando as "Mini-fábricas"
    let progressoPorcentagem = calcularPorcentagem(total, coladas);
    let totalFaltantes = calcularFaltantes(total, coladas);
    let mensagemMotivacional = gerarStatusMensagem(progressoPorcentagem);
    let custoMinimo = calcularCustoEstimado(totalFaltantes);

    // Exibição dos resultados manipulando o DOM
    let painel = document.getElementById("painelResultado");
    
    painel.innerHTML = `
        <h3>Estatísticas do Álbum</h3>
        <p><strong>Progresso:</strong> ${progressoPorcentagem}%</p>
        <p><strong>Faltam:</strong> ${totalFaltantes} figurinhas</p>
        <p><strong>Repetidas:</strong> ${repetidas}</p>
        <p><strong>Investimento Mínimo Faltante:</strong> R$ ${custoMinimo.toFixed(2)}</p>
        <hr>
        <p><em>${mensagemMotivacional}</em></p>
    `;

    // Modifica a propriedade CSS para exibir o bloco de resultado
    painel.style.display = "block";
}
