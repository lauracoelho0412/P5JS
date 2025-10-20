let cartas;
let carregandoImagem = false;
let nome = '';
let input;

async function nomeDigitado() {
  nome = input.value();
  console.log(nome);
  cartas = await buscaCartas(nome);
}

async function buscaCartas(nome){
  const resposta = await fetch('https://api.tcgdex.net/v2/en/cards?name=' + nome);
  const json = await resposta.json();
 
  return json;
}

async function setup() {
  createCanvas(350, 450);
  background(0);
  
  input = createInput('squirtle');
  input.position(50, 15);
  
  let botao = createButton('confirmar');
  botao.position(230, 15);
  botao.mousePressed(nomeDigitado); 
  

}


async function mostraCarta(){
  const carta = random(cartas);
  
   if(carta.image){
     carta.image = await carregarImagem(carta.image);
   }
  
  image(carta.image, 30, 50, 200, 360);
}

function draw() {
   if (frameCount % 300 == 0) {
   mostraCarta();
   }
}

function carregarImagem(url){
 carregandoImagem = true;
  return new Promise((resolve, reject) => {
    loadImage(
      url + '/high.png',
      img => {
        carregandoImagem = false;
        resolve(img);
      },
      err => {
        console.error("Erro ao carregar imagem:", err);
        resolve(null); // Evita quebrar o fluxo
      }
    );
  });
}