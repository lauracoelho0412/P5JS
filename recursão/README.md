# 🟦 Desenho Recursivo de Quadrados em p5.js

Este projeto demonstra o uso de **recursão** em **p5.js** para criar um padrão geométrico de quadrados azuis com tons que clareiam a cada camada.  
O código utiliza conceitos de desenho recursivo e manipulação de cores para gerar uma composição visual interessante e dinâmica.

---

## 🎨 Descrição do Projeto

A função `recursiveSquares()` desenha uma estrutura fractal de quadrados, onde cada camada gera **quatro novos quadrados** — dois na parte superior e dois na parte inferior do desenho.  
Cada nova camada é **menor** e possui uma **cor azul mais clara** que a anterior.

O resultado é uma figura simétrica e harmoniosa, com aparência de uma árvore de quadrados.

---

## 🧩 Tecnologias Utilizadas

- [p5.js](https://p5js.org/) — biblioteca JavaScript para arte generativa e gráficos 2D.  
- JavaScript (ES6) — lógica recursiva e manipulação de parâmetros.

---

## 🧠 Funcionamento do Código

### 🔹 Função `recursiveSquares(tamanho, quantidade, x, y, cor)`

1. **Caso base:**  
   Se `quantidade == 0`, a recursão é encerrada.  

2. **Passos recursivos:**  
   - Cria dois quadrados na parte superior, deslocados para esquerda e direita.  
   - Desenha o quadrado atual na posição `(x, y)` com a cor azul definida pelo parâmetro `cor`.  
   - Cria dois quadrados na parte inferior, também deslocados lateralmente.  

3. A cada chamada, o `tamanho` é dividido pela metade e o valor de `cor` aumenta em `+50`, tornando o azul mais claro a cada camada.

---

## 🖼️ Funções Principais

### `setup()`
- Cria o canvas de 400x400 pixels.  
- Define o fundo cinza-claro (`background(220)`).  
- Chama `recursiveSquares(200, 4, 100, 100, 50)` para iniciar o desenho.

### `draw()`
- Vazio, pois o desenho é estático (gerado apenas uma vez no `setup()`).

---

## 🔍 Estrutura Recursiva

```js
recursiveSquares(
  tamanho / 2,     // quadrado menor
  quantidade - 1,  // reduz a profundidade
  X,        // deslocamento horizontal
  Y,        // deslocamento vertical
  cor + 50         // clareia o tom do azul
);