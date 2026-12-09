alert("¡¡ALERTA!! ESTÁS POR ENTRAR A LA WEB CON LAS MEJORES RECETAS DEL MUNDO");

function hola() {alert("Esta receta está inspirada en la receta de mi abuela y espero que puedan disfrutar realizarla en sus casas. La versatilidad nos despierta la creatividad y nos invita a probar sabores y cosas nuevas <3 - Creado por Camila Jara (Potrero Digital).");}
function cambio1() {
                   document.body.style.backgroundColor = "#141618";
                   document.body.style.color = "#F4F2ED";
                   document.querySelectorAll("header, section, nav, footer, .tips, .recetas").forEach((el) => {
                   el.style.backgroundColor = "#1E2124";
                   el.style.color = "#F4F2ED";});
                   document.querySelectorAll("p, li").forEach((el) => {
                   el.style.color = "#F4F2ED";});
                   document.querySelectorAll("h1, h2, h3, h4").forEach((el) => {
                   el.style.color = "#FFD166";});
                   document.querySelectorAll("b, strong").forEach((el) => {
                   el.style.color = "#F6BD60";});
                   document.querySelectorAll("a").forEach((el) => {
                   el.style.color = "#72EFDD";});
                   document.querySelectorAll("button").forEach((el) => {
                   el.style.backgroundColor = "#FFD166";
                   el.style.color = "#141618"; });
                   }

function cambio2() {
                   document.body.style.backgroundColor = "";
                   document.body.style.color = "";
                   document.querySelectorAll("header, section, nav, footer, .tips, .recetas, p, li, h1, h2, h3, h4, b, strong, a, button").forEach((el) => {el.style.backgroundColor = "";
                   el.style.color = "";});
                   }
function datosWebmaster() {alert("Webmaster: Camila Jara\n" +
    "Curso: Programación Web - Potrero Digital\n" +
    "Proyecto: Recetas de la Abuela (Ñoquis de papa)\n" +
    "Año: 2026");}
