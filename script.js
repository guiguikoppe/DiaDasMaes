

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

    setTimeout(type,40);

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
  emoji:'👩‍👧',
  title:'Mãe e filha',
  desc:'Momentos inesquecíveis.'
},

{
  emoji:'🍰',
  title:'Aniversários',
  desc:'Sempre comemorando juntos.'
},

{
  emoji:'🌻',
  title:'Jardim',
  desc:'Flores e felicidade.'
},

{
  emoji:'✈️',
  title:'Viagens',
  desc:'Lugares incríveis.'
}

];

const grid = document.getElementById('galleryGrid');

galleryData.forEach(item=>{

  const card = document.createElement('div');

  card.className = 'gallery-card';

  card.innerHTML = `

    <div class="card-img">
      ${item.emoji}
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

    current += 5;

    counter.innerText = current;

    if(current >= target){

      counter.innerText = target;

      clearInterval(interval);

    }

  },20);

});