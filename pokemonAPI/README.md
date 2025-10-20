# 🃏 Visualizador de Cartas Pokémon com p5.js

Este projeto utiliza **p5.js** e a **API do TCGDex** para buscar e exibir cartas do Pokémon TCG (Trading Card Game) a partir do nome digitado pelo usuário.  
A aplicação cria um pequeno canvas que exibe aleatoriamente imagens das cartas relacionadas ao Pokémon pesquisado.

---

## 🚀 Funcionalidades

- 🔍 Busca cartas por nome utilizando a API pública do [TCGDex](https://api.tcgdex.net/v2/).  
- 🖼️ Exibe aleatoriamente imagens das cartas no canvas.  
- 💬 Campo de entrada para o nome do Pokémon e botão de confirmação.  
- ⏳ Atualiza a carta exibida automaticamente a cada intervalo de tempo.  

---

## 🧩 Tecnologias Utilizadas

- [p5.js](https://p5js.org/) — biblioteca JavaScript para criação de gráficos interativos.  
- [TCGDex API](https://docs.tcgdex.net/) — API aberta com dados do Pokémon TCG.  
- JavaScript moderno com `async/await` e `fetch`.

---

## 💻 Como Funciona

1. O usuário digita o nome de um Pokémon no campo de texto.  
2. Ao clicar em **Confirmar**, a função `nomeDigitado()` é chamada:  
   - Ela envia uma requisição para a API, buscando todas as cartas com aquele nome.  
   - As cartas retornadas são armazenadas na variável `cartas`.  
3. A função `mostraCarta()` escolhe uma carta aleatória e exibe sua imagem no canvas.  
4. O `draw()` é executado continuamente e, a cada **300 frames**, uma nova carta é mostrada.  