const button = document.getElementById("calcular");

button.addEventListener("click", () => {
    const inicio = document.getElementById("inicio");
    const fin = document.getElementById("fin");

    const fechaInicio = new Date(inicio.value).getTime();
    const fechaFin = new Date(fin.value).getTime();

    const diferencia = fechaFin - fechaInicio;

    const dia = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const hora = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    const days = document.getElementById("day");
    days.textContent = dia;

    const hours = document.getElementById("hour");
    hours.textContent = hora;

    const minutes = document.getElementById("minutes");
    minutes.textContent =  minutos;

    const seconds = document.getElementById("second");
    seconds.textContent = segundos;


}, 1000);

