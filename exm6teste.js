//QUANDO A PÁGINA CARREGA
//utilitárias
const obterElemento = (id) => document.getElementById(id);

//capturar palpite e transformar em int
const obterPalpite = () => parseInt(obterElemento("palpite").value);

//verificar se palpite é válido
const verificarPalpite = (x) => x < 1 || x > 100;

//declarar tentativas
let numeroTentativas = 10;

//gerar número secreto
const numeroSecreto = Math.floor(Math.random() * 100) + 1;
console.log(numeroSecreto);

//mostrar tentativas restantes
//selecionar <p> que vai mostrar as tentativas
const paragrafoTentativas = obterElemento("tentativas");
//exibir texto com template string
paragrafoTentativas.textContent = `${numeroTentativas} tentativas restantes`;

//resultado
//selecionar <p> que vai mostrar resultado
const paragrafoResultado = obterElemento("resultado");


//QUANDO CHUTAR
//função gigante pro botão
function chutarPalpite(){
    let numeroPalpite = obterPalpite();
    
    if (verificarPalpite(numeroPalpite)){
        alert("Palpite inválido, chute um número de 1 a 100");
        return;
    };
    if (numeroTentativas == 0){
         paragrafoTentativas.textContent = `${numeroTentativas} tentativas restantes`;
         paragrafoResultado.textContent = "Você perdeu :(";
         paragrafoResultado.classList.remove('ganhou');
         paragrafoResultado.classList.add('perdeu');
         return;    
    };
    if (numeroPalpite == numeroSecreto){
         numeroTentativas--;
         paragrafoTentativas.textContent = `${numeroTentativas} tentativas restantes`;
         paragrafoResultado.textContent = "Parabéns, você acertou :D";
         paragrafoResultado.classList.remove('perdeu');
         paragrafoResultado.classList.add('ganhou');  
         return;    
    };
    
    numeroTentativas--;
    paragrafoTentativas.textContent = `${numeroTentativas} tentativas restantes`;
    
    if (numeroTentativas == 0){
         paragrafoResultado.textContent = "Você perdeu :(";
         paragrafoResultado.classList.remove('ganhou');
         paragrafoResultado.classList.add('perdeu');
         return;
    };
    
    if (numeroPalpite > numeroSecreto){
         paragrafoResultado.textContent = "O número secreto é menor";
    } else {
         paragrafoResultado.textContent = "O número secreto é maior";
    };
}