var SetaEsquerda = window.document.getElementById("seta_esquerda")
var card1 = window.document.getElementById("card_1")
var card2 = window.document.getElementById("card_2")
var card3 = window.document.getElementById("card_3")
var SetaDireita = window.document.getElementById("seta_direita")

function RolarParaDireita(){
    card1.style ="display:none"
    card3.style ="display:flex"
    SetaDireita.style ="display:none"
    SetaEsquerda.style ="display:flex; margin-left:85%"
}

function RolarParaEsquerda(){
    card3.style ="display:none"
    card1.style ="display:flex"
    SetaEsquerda.style ="display:none"
    SetaDireita.style ="display:flex margin-left:100%"
}