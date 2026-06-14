const palavras = [
    "panicos",
    "brindes",
    "trilhas",
    "novelas",
    "cortina",
    "uva",
    "marlon",
    "maca",
    "pacoca",
    "gojo"
  ];

const imgs = [
    './imgs/forcapau.png',
    './imgs/forcabeta.png',
    './imgs/forcabraço2.png',
    './imgs/forcabraço.png',
    './imgs/forcapernona2.png',
    './imgs/forcapernona.png',
    './imgs/forcacabelo.png'
]

let indexPalavra = 0;
let currentImgIndex = 0;
let tentativas = 0;

const escolherPalavraAleatoria = () => {
    const indiceAleatorio = Math.floor(Math.random() * palavras.length);
    return palavras[indiceAleatorio];
};

const palavraElemento = document.getElementById('palavra');
let palavraAleatoria = escolherPalavraAleatoria();
palavraElemento.textContent = palavraAleatoria;

const exibirPalavra = () => {
    palavraElemento.innerHTML = '';

    for (let letra of palavraAleatoria) {
        const span = document.createElement('span');
        span.textContent = letra;
        span.classList.add('letra');
        palavraElemento.appendChild(span);
        span.dataset.letra = letra.toUpperCase();
    }
};

const createButton = (text) => {
    const btn = document.createElement('button');
    btn.classList.add('btn');
    btn.textContent = text;

    btn.addEventListener('click', () => {
        if (palavraAleatoria.toUpperCase().includes(text)) {
            const letras = document.querySelectorAll(`.letra[data-letra="${text}"]`);
            letras.forEach(letraSpan => {
                letraSpan.style.color = '#FFF';
                letraSpan.style.opacity = '1';
                indexPalavra++;
            });
            btn.classList.add('btn-correto');
        } else {
            btn.classList.add('btn-errado');
            const img = document.querySelector('.imgs img');
            img.src = imgs[currentImgIndex];
            currentImgIndex++;
            tentativas++;
        }
        verificaResultado();
        btn.disabled = true;
    });

    const buttonsContainer = document.querySelector('.buttons');
    buttonsContainer.appendChild(btn);
};

const alfabeto = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
];

const verificaResultado = () => {
    if(indexPalavra === palavraAleatoria.length) {
        document.querySelector(".ganho").style.display = 'flex';
    }
    else if(tentativas === 7) {
        document.querySelector(".perdeu").style.display = 'flex';
    }
}

const loadGame = () => {
    alfabeto.forEach(letra => createButton(letra));
    exibirPalavra();
};

loadGame();
