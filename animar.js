
let animada = document.querySelectorAll(".animada");

function mostrarScroll() {
    let scrollTop = document.documentElement.scrollTop;
    for(var i=0; i < animada.length; i++ ) {
        let alturaAnimado = animada [i].offsetTop;
        if (alturaAnimado - 500 < scrollTop) {
            animada[i].style.opacity = 1;
            animada[i].classList.add("mostrarArriba");
        }
    }
}

window.addEventListener('scroll',mostrarScroll);
