const startDate = new Date("2026-05-02T00:00:00");

function updateCounter() {

    const today = new Date();

    let months =
        (today.getFullYear() - startDate.getFullYear()) * 12 +
        (today.getMonth() - startDate.getMonth());

    if (today.getDate() < startDate.getDate()) {
        months--;
    }

    const lastMonth = new Date(startDate);

    lastMonth.setMonth(startDate.getMonth() + months);

    const days = Math.floor(
        (today - lastMonth) / (1000 * 60 * 60 * 24)
    );

    document.getElementById("months").innerHTML = months;
    document.getElementById("days").innerHTML = days;

}

updateCounter();

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (10 + Math.random() * 18) + "px";

    heart.style.animationDuration = (6 + Math.random() * 8) + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 14000);

}

setInterval(createHeart, 350);


const play = document.getElementById("playMusic");
const music = document.getElementById("music");
const equalizer = document.querySelector(".equalizer");
const progress = document.querySelector(".progress-bar");

play.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        play.innerHTML = "❚❚";

        equalizer.classList.add("playing");

    } else {

        music.pause();

        play.innerHTML = "▶";

        equalizer.classList.remove("playing");

    }

});

music.addEventListener("timeupdate", () => {

    const percentage = (music.currentTime / music.duration) * 100;

    progress.style.width = percentage + "%";

});

music.addEventListener("ended", () => {

    play.innerHTML = "▶";

    equalizer.classList.remove("playing");

    progress.style.width = "0%";

});

const envelope = document.getElementById("openLetter");

const paper = document.getElementById("letterPaper");

const typing = document.getElementById("typingText");

const text = `

Meu amor,

Quando te vi pela primeira vez, alguma coisa mudou dentro de mim.

Eu me encantei por você de um jeito que nem consigo explicar.

Naquele momento eu não fazia ideia dos planos que Deus estava preparando para nós dois.

É engraçado pensar que tudo aconteceu de forma tão inesperada.

Nós nos encontramos quase por acaso...

E, de repente, parecia que já nos conhecíamos há muito tempo.

Nossa conexão aconteceu de um jeito tão natural que hoje eu não consigo imaginar minha vida sem você.

Sou muito grato por cada sorriso, cada abraço, cada conversa e por todos os momentos que vivemos.

Como eu sempre digo...

Cada momento junto com você é muito especial para mim.

Assim como você esteve comigo naquele dia chuvoso onde tudo começou kkkkk.

Acho que nunca vou esquecer aquele dia.

Porque foi ali que, sem perceber, encontrei a pessoa que hoje é o meu lugar favorito no mundo.

Eu te amo.

E meu amor por você cresce todos os dias.

Obrigado por tudo meu amor.

❤️

Com todo meu amor,

Thiago.
`;

envelope.addEventListener("click", () => {

    envelope.style.display = "none";

    paper.style.display = "block";

    let i = 0;

    const interval = setInterval(() => {

        typing.innerHTML += text.charAt(i);

        i++;

        paper.scrollTop = paper.scrollHeight;

        if (i >= text.length) {

            clearInterval(interval);

        }

    }, 35);

});

/*==============================

GALERIA

==============================*/

const photos = [
    {
        image: "assets/primeira.jpeg",
        title: "❤️"
    },

    {
        image: "assets/segunda.jpeg",
        title: "Nossa primeira foto juntos❤️"
    },

    {
        image: "assets/terceira.jpeg",
        title: "Você sempre muito linda em todas as fotos 🌸"
    },

    {
        image: "assets/quarta.jpeg",
        title: "'primeiro date' no BK kkkk ❤️"
    },

    {
        image: "assets/quinta.jpeg",
        title: "Verdadeiro primeiro date no shopping <br>❤️"
    },
    {
        image: "assets/sexta.jpeg",
        title: "Primeira cartinha, guardo até hoje <br>❤️"
    },
    {
        image: "assets/setima.jpeg",
        title: "A foto que mais gosto<br>❤️"
    },
    {
        image: "assets/oitava.jpeg",
        title: "A gente coincidentemente combinando <br>❤️"
    },
    {
        image: "assets/nona.jpeg",
        title: "O mulher pra amar tirar foto kkk <br>❤️"
    },
    {
        image: "assets/decima.jpeg",
        title: "Date no shopping parte 2 kkk <br>❤️"
    },
    {
        image: "assets/decima-2.jpeg",
        title: "Atlético mineiro <br>❤️"
    },
    {
        image: "assets/decimaprimeira.jpeg",
        title: "Nossa foto juntos no seu aníversario <br>❤️"
    },
    {
        image: "assets/decimasegunda.jpeg",
        title: "Eu te amo demais<br>❤️"
    },
    {
        image: "assets/decimaterceira.jpeg",
        title: "Uma flor para a flor mais linda do mundo <br>❤️"
    },
    {
        image: "assets/decimaterceira-2.jpeg",
        title: "Você me faz muito feliz <br>❤️"
    },
    {
        image: "assets/decimaquarta.jpeg",
        title: "Vendo a selebosta juntos <br>❤️"
    },
    {
        image: "assets/decimaquinta.jpeg",
        title: "Mais uma vez juntos vendo a selebosta <br>❤️"
    },
    {
        image: "assets/decimaquinta-2.jpeg",
        title: "Eu te amo Demais <br>❤️"
    },
    {
        image: "assets/decimasetima.jpeg",
        title: "Sempre juntos <br>❤️"
    },
    {
        image: "assets/decimasexta.jpeg",
        title: "Date gastronomicos juntos <br>❤️"
    },
    {
        image: "assets/decimasexta-2.jpeg",
        title: "Como voce é linda demais <br>❤️"
    },
    {
        image: "assets/decimaoitava.jpeg",
        title: "A gente coincidentemente combinando kkkkk <br>❤️"
    },
    {
        image: "assets/decimanona.jpeg",
        title: "Eu te amo Demais <br>❤️"
    },
    {
        image: "assets/vigesima1.jpeg",
        title: "Saindo pra tentar Correr kkkk <br>❤️"
    },
    {
        image: "assets/vigesima.jpeg",
        title: "Não consigo colocar em palavras o quanto eu te amo <br>❤️"
    },

];

/*

========================================

COLOQUE SUAS FOTOS AQUI

Basta adicionar mais objetos.

Exemplo:

{
    image:"assets/foto5.jpg",
    title:"Nossa viagem"
}

========================================

*/

let currentPhoto = 0;

const galleryImage = document.getElementById("galleryImage");

const galleryTitle = document.getElementById("galleryTitle");

const dots = document.querySelectorAll(".dot");

function updateGallery() {

    galleryImage.style.opacity = 0;

    galleryTitle.style.opacity = 0;

    setTimeout(() => {

        galleryImage.src = photos[currentPhoto].image;

        galleryTitle.innerHTML = photos[currentPhoto].title;

        galleryImage.style.opacity = 1;

        galleryTitle.style.opacity = 1;

    }, 250);

    dots.forEach(dot => dot.classList.remove("active"));

    dots[currentPhoto].classList.add("active");

}

document.querySelector(".next").onclick = () => {

    currentPhoto++;

    if (currentPhoto >= photos.length) {

        currentPhoto = 0;

    }

    updateGallery();

}

document.querySelector(".prev").onclick = () => {

    currentPhoto--;

    if (currentPhoto < 0) {

        currentPhoto = photos.length - 1;

    }

    updateGallery();

}