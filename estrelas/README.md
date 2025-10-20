# Simulação de Chuva / Estrelas com p5.js

Uma animação minimalista de chuva ou estrelas caindo em tela preta, criada com p5.js. As gotas possuem diferentes velocidades, tamanhos e espessuras, criando um efeito de profundidade realista.

## 🎨 Demonstração

A animação apresenta 150 gotas de chuva caindo ou subindo, a depender do sinal, continuamente na tela, onde gotas mais "próximas" (mais rápidas e grossas) contrastam com gotas mais "distantes" (mais lentas e finas).

## 📝 Como Funciona

### Estrutura dos Dados

Cada gota é representada por um array com três valores:
- `[0]` - Posição X (horizontal)
- `[1]` - Posição Y (vertical)
- `[2]` - Fator de profundidade (1 a 3)

### Lógica Principal

**Setup:**
- Cria um canvas que preenche toda a janela
- Inicializa 150 gotas com posições aleatórias
- Atribui um fator de profundidade aleatório para cada gota

**Draw (Loop):**
- Limpa o fundo para preto a cada frame
- Para cada gota:
  - **Espessura**: mapeada do fator de profundidade (0.5 a 3.5 pixels)
  - **Tamanho**: comprimento da linha (2 a 10 pixels)
  - **Velocidade**: velocidade de queda (2 a 5 pixels por frame)
  - Quando uma gota sai pela parte superior da tela, ela reaparece na parte inferior

## 🎯 Características

- ✨ Efeito de profundidade através de variação de tamanho e velocidade
- 🔄 Loop infinito - gotas se regeneram continuamente
- 📱 Responsivo - adapta-se ao tamanho da janela
- ⚡ Performance otimizada com arrays simples

## ⚙️ Personalização

Você pode ajustar os seguintes parâmetros:
```javascript
let quantidade = 150;  // Número de gotas (padrão: 150)
```

No loop de inicialização:
```javascript
gotas[i][2]= random(1,3);  // Fator de profundidade (1 a 3)
```

Nos mapeamentos dentro do `draw()`:
- `map(gotas[i][2],1,5,0.5,3.5)` - Range de espessura
- `map(gotas[i][2],1,5,2,10)` - Range de tamanho
- `map(gotas[i][2],1,5,2,5)` - Range de velocidade