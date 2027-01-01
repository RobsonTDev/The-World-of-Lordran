const modal = document.querySelector(".modal-historia");

const titulo = document.querySelector(".titulo-modal");

const texto = document.querySelector(".texto-modal");

const cartoes = document.querySelectorAll(".miniatura-historia");

const voltar = document.querySelector(".fechar-modal");

cartoes.forEach(function (cartao) {
    cartao.addEventListener("click", function () {
        const historia = cartao.getAttribute("data-historia");
        if (historia === "artorias") {
            titulo.textContent = "O Despertar da Chama";
            modal.style.backgroundImage = 'url("images/artorias3.jpg")';
            texto.innerHTML = `   <p class="texto-historia">
                    No princípio, o mundo era um manto cinzento, envolto em névoa e silêncio, sustentado por arquiárvores eternas e dragões de pedra imortais.
                </p>

                <p class="texto-historia">
                    Mas das profundezas, o Fogo despertou. E com a Primeira Chama veio a disparidade: o calor e o frio, a vida e a morte, a luz e a escuridão.
                    Das sombras, seres emergiram e reivindicaram as Almas dos Lordes. Com o poder dos raios, das chamas do caos e da própria morte, desafiaram os antigos senhores de escamas,
                    inaugurando a gloriosa Era do Fogo.
                </p>`;

        } else if (historia === "ornstein") {
            titulo.textContent = "O Crepúsculo dos Deuses";
            modal.style.backgroundImage = 'url("images/ornstein2.jpg")';
            texto.innerHTML = `<p class="texto-historia">
                   Contudo, nenhuma chama arde para sempre.
                   À medida que o fogo definha, as sombras se alongam e uma maldição recai sobre os homens.
                   O Sinal Negro marca a carne, condenando os mortos-vivos a caminhar eternamente, perdendo a sanidade, a memória e o propósito a cada morte,
                   até se tornarem meras cascas vazias.
                 </p>

                 <p class="texto-historia">
                   Neste crepúsculo de deuses caídos e reinos em ruínas, o tempo se dobra e o destino chama por um escolhido.
                   Resta apenas caminhar pelas cinzas de glórias passadas, enfrentar o peso de uma história fragmentada e decidir o destino do mundo:
                   alimentar a chama agonizante ou deixar que a escuridão finalmente reclame o seu trono.
                </p>`;
        }
        console.log(historia);
        modal.classList.add("aberto");
    });
});

voltar.addEventListener("click", function () {
    modal.classList.remove("aberto");
});