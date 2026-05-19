window.addEventListener('load', () => {

  document.querySelector('.loader').style.display = 'none';

});

const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {

  menu.classList.toggle('active');

});

function animarContador(id, objetivo){

  let contador = 0;

  const elemento = document.getElementById(id);

  const intervalo = setInterval(() => {

    contador += Math.ceil(objetivo / 100);

    if(contador >= objetivo){

      contador = objetivo;

      clearInterval(intervalo);

    }

    elemento.textContent = contador + '+';

  }, 30);

}

animarContador('contador1', 2500);
animarContador('contador2', 120);
animarContador('contador3', 45);

const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {

  if(document.documentElement.scrollTop > 300){

    topBtn.style.display = 'block';

  }else{

    topBtn.style.display = 'none';

  }

});

topBtn.addEventListener('click', () => {

  window.scrollTo({

    top:0,
    behavior:'smooth'

  });

});

const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', (e) => {

  e.preventDefault();

  alert('Mensaje enviado correctamente');

  formulario.reset();

});