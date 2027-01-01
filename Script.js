const modal = document.querySelector(".modal-historia"); 

const cartoes = document.querySelectorAll(".miniatura-historia");

const voltar = document.querySelector(".fechar-modal");

cartoes.forEach(function (cartao) {
    cartao.addEventListener("click", function () {
        modal.classList.add("aberto");
    });
}); 

voltar.addEventListener("click", function () {
    modal.classList.remove("aberto");
});