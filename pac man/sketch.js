let pacman,ghost,x,y,x1,y1;
function preload(){
  pacman = loadImage('pacman.png');
  ghost = loadImage('ghost.png');
}
function setup() {
  createCanvas(400, 400);
  x=-70;
  x1=-10;
}

function draw() {
  background(0);
  
  fill(0);
  stroke(0,0,255);
  rect(50,300,260,50);
  
  noStroke();
  fill(255,255,0);
  circle(15,15,10);
  circle(35,15,10);
  circle(55,15,10);
  circle(75,15,10);
  circle(95,15,10);
  
  
  y = 50 * sin(x/16)+100;
  image(ghost,x,y,70,70);
  x+=1;
 
  y1 = 30 * sin(x/10)+100;
  image(pacman,x1,y1,70,70);
  x1+=1.05;
  
  if(x>width)
    x=-70;
  
  if(x1>width)
    x1=-10;
}