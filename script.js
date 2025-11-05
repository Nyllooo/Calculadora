const visor = document.getElementById("resultado");

function insert(num) {

     let numero = visor.textContent;

     if (visor.textContent == "0") {
          visor.innerHTML
     }

     visor.innerHTML = numero + num;

     visor.classList.add("glow")
     setInterval(() => {

          visor.classList.remove('glow')
     }, 500);



};

function clean() {
     visor.textContent = "";
}

function back() {
     let numeroVisor = visor.textContent;


     visor.innerHTML = numeroVisor.substring(0, numeroVisor.length - 1)
};

function calcular() {
     let numeroVisor = visor.textContent;

     visor.innerHTML = eval(numeroVisor);
}