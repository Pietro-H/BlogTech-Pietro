const botoes = document.querySelectorAll("article button");

botoes.forEach(function (botao) {
    let curtiu = false;
    botao.addEventListiner("click", botaoClicado)
    function botaoClicado(){
        let texto = botao.querySelector("Span");
        if (curtiu === false){
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    }
});

const btnTemaEscuro = document.querySelector(".btn-tema-escuro");

btnTemaEscuro;addEventListiner("click", funciton () {
    document.body.clasList.toggles("tema.escuro");
})