# 🟡 Pac-Man e o Fantasma — Animação em p5.js

Este projeto recria uma **animação divertida inspirada em Pac-Man**, desenvolvida com **p5.js** 🎮  
Nela, o clássico **Pac-Man** e um **fantasma** percorrem a tela em trajetórias onduladas, simulando um pequeno jogo animado e colorido.

---

## 👾 Descrição do Projeto

A animação mostra:
- Um **fantasma** e o **Pac-Man** se movendo horizontalmente pela tela.  
- Suas posições verticais são calculadas com **funções senoidais**, criando um movimento suave e rítmico — como se estivessem “flutuando”.  
- O cenário contém **bolinhas amarelas** e um **caminho azul**, lembrando o estilo do labirinto clássico.

---

## 🧩 Tecnologias Utilizadas

- [p5.js](https://p5js.org/) — biblioteca JavaScript para arte generativa e animações 2D.  
- **JavaScript ES6** — controle de variáveis, funções e movimentação.  
- **Imagens PNG** — representações gráficas do Pac-Man e do fantasma.

---
## Cálculos das Ondulações (Funções Senoidais)

As trajetórias verticais dos personagens são geradas por funções do tipo seno, que produzem um movimento oscilatório suave:

```js
y  = 50 * sin(x / 16) + 100;  // Fantasma
y1 = 30 * sin(x / 10) + 100;  // Pac-Man