let gotas = [];
let quantidade = 150;
function setup() {
  createCanvas(windowWidth, windowHeight);
  stroke(255);
  
  for(let i=0; i<quantidade;i++){
    gotas[i]=[];
    gotas[i][0] = random(width);
    gotas[i][1]= random(height);
    gotas[i][2]= random(1,3);
    
  }
}

function draw() {
  background(0);
  for(let i=0;i<quantidade;i++){
    
    
    let expessura = map(gotas[i][2],1,5,0.5,3.5);
    strokeWeight(expessura);
    
    let tamanho = map(gotas[i][2],1,5,2,10);
    line(gotas[i][0], gotas[i][1],gotas[i][0], gotas[i][1]+ tamanho);
    
    let velocidade = map(gotas[i][2],1,5,2,5);
    gotas[i][1] -= velocidade;
    
    if(gotas[i][1]<0){
      gotas[i][0] = random(width);
      gotas[i][1] = height;
    }
      
  }
}