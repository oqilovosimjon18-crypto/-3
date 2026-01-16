
const burger__menu__canvas = document.getElementById("burger__menu__canvas");
const close__menu__canvas = document.getElementById("close__menu__canvas");

const cart__modal = document.getElementById("cart__modal");

const burger__ctx = burger__menu__canvas.getContext("2d");
const close__ctx = close__menu__canvas.getContext("2d");

burger__ctx.lineWidth = "4";
close__ctx.lineWidth = "4";

burger__ctx.strokeStyle = "white";
close__ctx.strokeStyle = "white";

close__ctx.beginPath();
close__ctx.moveTo(0,0);
close__ctx.lineTo(30,30);

close__ctx.moveTo(30,0);
close__ctx.lineTo(0,30);

close__ctx.stroke()

burger__ctx.beginPath();
burger__ctx.moveTo(0,2);
burger__ctx.lineTo(30,2);

burger__ctx.moveTo(0,15);
burger__ctx.lineTo(30,15);

burger__ctx.moveTo(0,28);
burger__ctx.lineTo(30,28);

burger__ctx.stroke()




// canvas canvas canvas canvas canvas canvas canvas canvas canvas canvas canvas canvas canvas canvas 

const open = () => {
close__menu__canvas.style.display = "block";
cart__modal.style.display = "block";
burger__menu__canvas.style.display = "none";
}

burger__menu__canvas.addEventListener("click",open);

const close = () => {
    close__menu__canvas.style.display = "none";
cart__modal.style.display = "none";
burger__menu__canvas.style.display = "block";
}

close__menu__canvas.addEventListener("click",close)