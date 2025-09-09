let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
   let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
   //console.log(intentos);
   if (numeroDeUsuario === numeroSecreto){
    asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces' }`);
    document.getElementById('reiniciar').removeAttribute('disabled');
   } else {
    if (numeroDeUsuario > numeroSecreto){
        asignarTextoElemento('p','El numero es menor');
    } else {
        asignarTextoElemento('p','El numero es mayor');
    }
   }
   intentos++;
   limpiarCaja();
   return;
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value ='';
}

function generarNumeroSecreto(){
    let numeroGenerado =  Math.floor(Math.random()*10)+1;
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    }else {
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del Numero Secreto');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    console.log(numeroSecreto);
    intentos = 1 ; 
}

function reiniciarJuego(){
    //limpiar caja, indicar mensaje de inicio, generear numero aleatorio, desabilitar el boton de nuevo juego, limpiar intentos
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    
}

condicionesIniciales();