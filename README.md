# ⚽ Gestor de Figurinhas – Copa do Mundo 2026

## 📋 Sobre o Projeto
O **Gestor de Figurinhas** é um sistema web desenvolvido para ajudar colecionadores a gerenciarem o progresso de seus álbuns da Copa do Mundo de 2026. A aplicação recebe dados como o total de figurinhas do álbum, quantidade de figurinhas coladas e repetidas, e gera estatísticas precisas em tempo real, além de exibir mensagens motivacionais personalizadas e uma estimativa de custo mínimo.

Este projeto foi desenvolvido como um **Desafio Prático** para consolidar os conceitos de **Funções em JavaScript**, focando em modularidade, encapsulamento (caixa preta) e manipulação do DOM.

---

## 🚀 Tecnologias Utilizadas
* **HTML5:** Estruturação semântica da interface e dos campos de formulário.
* **CSS3:** Estilização moderna, limpa e focada na experiência do usuário (UX).
* **JavaScript (ES6):** Lógica de programação dividida em "mini-fábricas" funcionais.

---

## 🧩 Arquitetura do Código (As Mini-fábricas)
A lógica do sistema foi estritamente modularizada no arquivo `script.js` para respeitar o conceito de responsabilidade única. O sistema conta com as seguintes funções:

1. **`calcularPorcentagem(total, coladas)`**: Recebe o total do álbum e as coladas, retornando o percentual de conclusão formatado com uma casa decimal.
2. **`calcularFaltantes(total, coladas)`**: Retorna a quantidade exata de figurinhas que faltam para completar o álbum.
3. **`gerarStatusMensagem(porcentagem)`**: Função "Caixa Preta" que avalia o progresso atual e retorna uma frase motivacional com base em regras condicionais.
4. **`calcularCustoEstimado(faltantes)`**: *(Desafio Extra)* Calcula o valor mínimo em reais necessário para comprar as figurinhas restantes, assumindo sorte máxima (sem repetições).
5. **`atualizarPainel()`**: Função principal acionada pelo evento `onclick` do HTML. É responsável por capturar as entradas, invocar as mini-fábricas e atualizar a interface gráfica.

---

## ⚙️ Funcionalidades e Critérios Atendidos
* ✅ **Padrão Ouro de Nomenclatura:** Funções e variáveis nomeadas em *camelCase*, sem acentos ou caracteres especiais, utilizando termos semânticos.
* ✅ **Muro de Vidro (Escopo Local):** Uso rigoroso de variáveis locais (`let`) dentro das funções, garantindo o encapsulamento e evitando a poluição do escopo global.
* ✅ **Uso do Return:** As funções especialistas realizam cálculos e devolvem os resultados explicitamente para a função orquestradora.
* ✅ **Tratamento de Dados:** Conversão explícita de strings vindas do formulário para números através da função `Number()`.

---

## 💻 Como Fazer Rodar

Para executar este projeto na sua máquina, você não precisa instalar nenhuma ferramenta ou servidor. Tudo roda direto no seu navegador de internet! Siga o passo a passo abaixo:

### 1. Organizar os Arquivos
Certifique-se de salvar os três arquivos do projeto **na mesma pasta** no seu computador, utilizando os nomes exatos abaixo:
* `index.html`
* `style.css`
* `script.js`

> ⚠️ **Importante:** Eles precisam estar juntos no mesmo diretório para que o HTML consiga carregar o visual (CSS) e a lógica (JS) corretamente.

### 2. Abrir o Projeto
1. Navegue até a pasta onde salvou os arquivos.
2. Dê um **duplo clique** sobre o arquivo `index.html` (ou clique com o botão direito e escolha "Abrir com", selecionando o seu navegador de preferência, como Google Chrome, Microsoft Edge, Firefox ou Brave).

### 3. Testar a Aplicação
1. Com a interface aberta no navegador, insira valores de teste nos campos.
   * *Exemplo:* Total de Figurinhas: `670` | Já Coladas: `335` | Repetidas: `20`
2. Clique no botão **"Calcular Progresso"**.
3. O painel de resultados surgirá na tela instantaneamente com todas as estatísticas processadas pelas mini-fábricas!

---

## 📂 Estrutura de Arquivos
```text
├── index.html       # Estrutura e interface visual do usuário
├── style.css        # Estilização e design visual da aplicação
├── script.js        # Lógica de programação e mini-fábricas JS
└── README.md        # Documentação do projeto (este arquivo)
