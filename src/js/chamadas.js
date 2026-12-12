// Botão Ver Mais
const listaProjetos = document.getElementById('lista-projetos');
const ver = document.getElementById('ver');

function vermais() {
    const aberto = listaProjetos.classList.toggle('aberto');
    ver.innerHTML = aberto ? 'ver menos' : 'ver mais';
}

// Botões do menu responsivo
function openMenu() {
    document.querySelector(".menu-responsivo").style.height = '100%';
    document.querySelector(".btn-menu").style.display='none';
}

function fechaMenu() {
    document.querySelector(".menu-responsivo").style.height = '0';
    document.querySelector(".btn-menu").style.display='block';
}

function removerBtn() {
    const x = document.querySelector(".menu-responsivo");
    const btn = document.querySelector(".btn-menu");
    if (window.innerWidth >= 650) {
        btn.style.display='none';
    } else if (window.innerWidth >= 650 || x.style.height=='100%') {
        btn.style.display='none';
    } else {
        btn.style.display='block';
    }
}

// Chamada dos botões de redes sociais
const linkedin = 'https://www.linkedin.com/in/matheus-matos-1a523221b/';
const git = 'https://github.com/matheusmatosr?tab=repositories';
const github = 'https://github.com/matheusmatosr';

function chamarGithub2(){
    window.location = github;
}
function chamarlinkedin(){
    window.location = linkedin;
}
function chamarGithub(){
    window.location = git;
}
