# 🌌 Sistema Solar Animado em p5.js

Este projeto é uma simulação artística e interativa do **Sistema Solar**, desenvolvida com **p5.js**.  
Os planetas orbitam o Sol em diferentes velocidades, acompanhados de um fundo estrelado dinâmico e uma **nave espacial controlada pelo mouse** 🛸.

---

## ☀️ Descrição do Projeto

A aplicação utiliza **imagens animadas (GIFs)** dos planetas e **movimentos elípticos** para representar suas órbitas.  
As estrelas se movem no fundo, criando um efeito de profundidade e movimento — como se o observador estivesse viajando pelo espaço.

Cada planeta segue um padrão de rotação próprio, simulando suas órbitas em diferentes velocidades e distâncias do Sol.

---

## 🧩 Tecnologias Utilizadas

- [p5.js](https://p5js.org/) — biblioteca JavaScript para arte generativa e gráficos 2D.  
- **JavaScript ES6** — controle de animações, arrays e loops.  
- **Imagens e GIFs** — representação visual dos planetas e da nave espacial.

---

## 🌠 Funcionalidades

- ✨ **Céu estrelado animado** — as estrelas se movem de baixo para cima, com tamanhos e velocidades diferentes.  
- 🪐 **Órbitas elípticas** — cada planeta tem seu próprio raio e velocidade angular.  
- 🌕 **Lua orbitando a Terra** — efeito de movimento epicicloide.  
- 🚀 **Nave espacial controlada pelo mouse** — o usuário pode mover a nave livremente.  
- 🖼️ **Imagens realistas dos planetas** — usando arquivos `.gif` e `.png`.

---

## 🧠 Estrutura do Código

### 🔹 `preload()`
Carrega todas as imagens necessárias (planetas, lua, nave, etc) antes de iniciar o programa.

### 🔹 `setup()`
Cria o canvas em **tela cheia** e inicializa as estrelas com posições e tamanhos aleatórios.

### 🔹 `draw()`
Atualiza continuamente:
- O fundo estrelado.  
- As órbitas e posições dos planetas.  
- O movimento da lua em torno da Terra.  
- O movimento da nave espacial controlada pelo mouse.

---

## 🌍 Principais Elementos

| Corpo Celeste | Raio da Órbita | Velocidade Angular | Tamanho Aproximado |
|----------------|----------------|--------------------|--------------------|
| ☿ Mercúrio     | 250 px         | 0.006 rad/frame    | 20x10 px           |
| ♀ Vênus        | 430 px         | 0.006 rad/frame    | 20x20 px           |
| 🌎 Terra       | 600 px         | 0.003 rad/frame    | 20x20 px + Lua     |
| 🔴 Marte       | 850 px         | 0.003 rad/frame    | 15x15 px           |
| 🪐 Júpiter     | 1100 px        | 0.002 rad/frame    | 60x60 px           |
| 💍 Saturno     | 1350 px        | 0.002 rad/frame    | 180x180 px         |
| 🌀 Urano       | 1700 px        | 0.0009 rad/frame   | 45x45 px           |
| 🌊 Netuno      | 2000 px        | 0.0009 rad/frame   | 45x45 px           |

---

## 🌙 Movimento da Lua

A Lua orbita a Terra com um **movimento epicicloide**, dado pelas fórmulas:

```js
x9 = x3 + 10 * cos(10 * ang2);
y9 = y3 + 10 * sin(10 * ang2);