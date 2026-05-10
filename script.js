
/* TYPEWRITER */

const paragraphs = [

"Existem sentimentos que nunca cabem em palavras, mas hoje eu quero tentar demonstrar pelo menos uma parte do amor e da gratidão que sinto por você.",

"Mãe, obrigado por sempre estar ao meu lado, me apoiando, me protegendo e acreditando em mim até quando eu mesmo duvidei.",

"Cada abraço seu me trouxe conforto, cada conselho me ajudou a crescer e cada momento ao seu lado se tornou uma lembrança eterna no meu coração.",

"Você é meu maior exemplo de força, carinho e amor incondicional. Tudo o que sou hoje tem um pedaço de você.",

"Eu te amo mais do que qualquer texto seria capaz de explicar. Feliz Dia das Mães 💖"

];

const box = document.getElementById('typewriterBox');

let p = 0;
let c = 0;

function type(){

  if(p >= paragraphs.length){
    return;
  }

  const text = paragraphs[p];

  if(c < text.length){

    box.innerHTML += text.charAt(c);

    c++;

    setTimeout(type,20);

  }else{

    box.innerHTML += '<br><br>';

    p++;

    c = 0;

    setTimeout(type,500);
  }
}

window.onload = ()=>{

  setTimeout(type,1000);

}

/* GALERIA */

const galleryData = [

{
  img:'img/maeEfilho.jpeg',
  title:'Mãe e filho',
  desc:'Momentos inesquecíveis juntos.'
},


{
  video:'img/aniversarios.mp4',
  title:'Aniversários',
  desc:'Cada comemoração ao seu lado fica especial.'
},

{
  img:'img/familia.jpeg',
  title:'Família',
  desc:'Um amor que se multiplica a cada geração.'
},

{
  img:'img/viagens.jpeg',
  title:'Viagens',
  desc:'Lugares incríveis vividos ao seu lado.'
}

];

const grid = document.getElementById('galleryGrid');

galleryData.forEach(item=>{

  const card = document.createElement('div');

  card.className = 'gallery-card';

 card.innerHTML = `

  <div class="card-img">

    ${
      item.video
      ? `
        <video autoplay muted loop playsinline>
          <source src="${item.video}" type="video/mp4">
        </video>
      `
      : item.img
      ? `<img src="${item.img}" alt="${item.title}">`
      : item.emoji
    }

  </div>

  <div class="card-body">
    <h3>${item.title}</h3>
    <p>${item.desc}</p>
  </div>

  <div class="card-footer">
    <button class="like-btn">❤️ Curtir</button>
  </div>

`;

  grid.appendChild(card);

});

/* CONTADOR */

const counters = document.querySelectorAll('.counter-num');

counters.forEach(counter=>{

  const target = +counter.dataset.target;

  let current = 0;

  const interval = setInterval(()=>{

    current += 100;

    counter.innerText = current;

    if(current >= target){

      counter.innerText = target;

      clearInterval(interval);

    }

  },20);

});