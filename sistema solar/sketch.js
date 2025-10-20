let estrelas = [];
let quantidade=150;x=0;y=0;a=250;b=80;ang=0;ang1=0;ang2=0;ang3=0;
let mercurio, venus, terra, marte, jupiter, saturno, urano, netuno, lua, nave;
let halfcircle;

function preload(){
  halfcircle = loadImage('halfcircle.png');
  mercurio = loadImage('mercurio.gif');
  venus = loadImage('venus.gif');
  terra = loadImage('terra.gif');
  marte = loadImage('marte.gif');
  jupiter = loadImage('jupiter.gif');
  saturno = loadImage('saturno.gif');
  urano = loadImage('urano.gif');
  netuno = loadImage('netuno.gif');
  lua = loadImage('lua.webp');
  nave = loadImage('nave-espacial.png');
}
function setup() {
  createCanvas(windowWidth, windowHeight);
  stroke(255);
  
  for(let i=0; i<quantidade;i++){
    estrelas[i]=[];
    estrelas[i][0] = random(width);
    estrelas[i][1]= random(height);
    estrelas[i][2]= random(1,3);
    
  }
}

function draw() {
  background(0);
  stroke(255);
  
  //Estrelas
  for(let i=0;i<quantidade;i++){
    
    let expessura = map(estrelas[i][2],1,5,0.5,3.5);
    strokeWeight(expessura);
    
    let tamanho = map(estrelas[i][2],1,5,2,10);
    line(estrelas[i][0], estrelas[i][1],estrelas[i][0], estrelas[i][1]+ tamanho);
    
    let velocidade = map(estrelas[i][2],1,5,0.3,1.5);
    estrelas[i][1] -= velocidade;
    
    if(estrelas[i][1]<0){
      estrelas[i][0] = random(width);
      estrelas[i][1] = height;
    }
      
  }
  
  //Centro de tudo
  let centro = 300;
  let centro1= height/2;
  
  //Sol
  fill(252,130,3);
  stroke(252,130,3);
  circle(centro,centro1,200); 
  
  stroke(255);
  noFill();
  
  //Mercúrio
  let x1=cos(ang)*a/2+285;
  let y1=sin(ang)*b/2+height/2 - 5.5;
  ellipse(centro,centro1,a,b);
  image(mercurio,x1,y1,20,10);
  
  //Venus
  let x2=cos(ang)*(a+180)/2+285;
  let y2=sin(ang)*(b+50)/2+height/2 - 10;
  ellipse(centro,centro1,430,130);
  image(venus,x2,y2,20,20);
  
  //Terra
  let x3=cos(ang1)*(a+350)/2+285;
  let y3=sin(ang1)*(b+120)/2+height/2 - 10;
  ellipse(centro,centro1,600,200);
  image(terra,x3,y3,20,20);
  
  //Lua movimento epicicloide
  let x9= x3+10*cos(10*ang2);
  let y9= y3+10*sin(10*ang2);
  image(lua,x9,y9,7,7);
  
  //Marte
  let x4=cos(ang1)*(a+600)/2+285;
  let y4=sin(ang1)*(b+170)/2+height/2 - 5;
  ellipse(centro,centro1,850,250);
  image(marte,x4,y4,15,15);
  
  //Júpiter
  let x5=cos(ang2)*(a+850)/2+285;
  let y5=sin(ang2)*(b+240)/2+height/2 - 30;
  ellipse(centro,centro1,1100,320);
  image(jupiter,x5,y5,60,60);
  
  //Saturno
  let x6=cos(ang2)*(a+1050)/2+255;
  let y6=sin(ang2)*(b+370)/2+height/2 - 85;
  ellipse(centro,centro1,1350,450);
  image(saturno,x6,y6,180,180);
  
  //Urano
  let x7=cos(ang3)*(a+1450)/2+285;
  let y7=sin(ang3)*(b+470)/2+height/2 - 25;
  ellipse(centro,centro1,1700,550);
  image(urano,x7,y7,45,45);
  
  //Netuno
  let x8=cos(ang3)*(a+1750)/2+285;
  let y8=sin(ang3)*(b+620)/2+height/2 - 25;
  ellipse(centro,centro1,2000,700);
  image(netuno,x8,y8,45,45);
  
  //Velocidades
  ang+=0.006;
  ang1+=0.003;
  ang2+=0.002;
  ang3+=0.0009;
  
  (halfcircle,180,centro1-120, 240, 240);
  
  //Nave Espacial
  image(nave,mouseX,mouseY,50,50);
}