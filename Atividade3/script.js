const botaoIncrementar = document.getElementById('incrementar');
const botaoDecrementar = document.getElementById('decrementar');
const visualizaNumero = document.getElementById('contador-numero'); 

const inputTexto = document.getElementById('campo-entrada');
const mostraCaracteres = document.getElementById('contador-caracteres');
const divDasMensagens = document.getElementById('mensagens');

const escolheLista = document.getElementById('tipo-de-lista');
const botaoAddLista = document.getElementById('adicionar-lista');
const divDasListas = document.getElementById('local-da-lista');

const botaoLimpar = document.getElementById('reset');

let numero = 0;

botaoIncrementar.addEventListener('click', function() {
    numero = numero + 1;
    visualizaNumero.innerText = numero;
});

botaoDecrementar.addEventListener('click', function() {
    if (numero > 0) {
        numero = numero - 1;
        visualizaNumero.innerText = numero;
    } else {
        alert("O contador já está em zero!"); 
    }
});

inputTexto.addEventListener('input', function() {
    let textoDigitado = inputTexto.value;
    let textoSemEspaco = textoDigitado.replace(/\s/g, ''); 
    mostraCaracteres.innerText = textoSemEspaco.length + " caracteres";
});

inputTexto.addEventListener('keydown', function(tecla) {
    if (tecla.key === 'Enter') {
        let novoParagrafo = document.createElement('p'); 
        novoParagrafo.innerText = inputTexto.value; 
        divDasMensagens.appendChild(novoParagrafo); 
        inputTexto.value = ""; 
        mostraCaracteres.innerText = "0 caracteres";
    }
});

botaoAddLista.addEventListener('click', function() {
    divDasListas.innerHTML = ""; 
    let tipoSelecionado = escolheLista.value; 
    let listaNova = document.createElement(tipoSelecionado); 
    
    let item1 = document.createElement('li');
    item1.innerText = "Item 1";
    let item2 = document.createElement('li');
    item2.innerText = "Item 2";
    let item3 = document.createElement('li');
    item3.innerText = "Item 3";
    
    listaNova.appendChild(item1);
    listaNova.appendChild(item2);
    listaNova.appendChild(item3);
    
    divDasListas.appendChild(listaNova);
});

botaoLimpar.addEventListener('click', function() {
    numero = 0;
    visualizaNumero.innerText = "0"; 
    inputTexto.value = ""; 
    mostraCaracteres.innerText = "0 caracteres";
    divDasMensagens.innerHTML = ""; 
    divDasListas.innerHTML = ""; 
});