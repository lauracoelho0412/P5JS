function recursiveSquares(tamanho, quantidade, x, y, cor){
  if (quantidade == 0){
    return;
  }
  
  //Quadrados de cima
   recursiveSquares(tamanho/2, quantidade-1, x + tamanho/2 + tamanho/4, y - tamanho/4, cor + 50);
   recursiveSquares(tamanho/2, quantidade-1, x - tamanho/4, y - tamanho/4, cor + 50);
  
  fill(0, 0, cor);
  noStroke();
  square(x, y, tamanho);
  
  //Quadrados de baixo
   recursiveSquares(tamanho/2, quantidade-1, x - tamanho/4, y + tamanho/2 + tamanho/4, cor + 50);
  recursiveSquares(tamanho/2, quantidade-1, x + tamanho/2 + tamanho/4, y + tamanho/2 + tamanho/4, cor + 50);
}

function setup() {
  createCanvas(400, 400);
  background(220);
  recursiveSquares(200, 4 , 100 , 100, 50);

}

function draw() {
  
}