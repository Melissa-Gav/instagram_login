var intentos = 3;

document.getElementById("Login").onclick = function(){

    var usuario = document.getElementById("usuario").value;
    var contra = document.getElementById("contra").value;

    if(usuario === "usuario@instagram.xd" && contra === "123456"){

        document.getElementById("mensaje").textContent =
        "¡Bienvenido " + usuario + "!";

    }

    else{

        intentos--;

        document.getElementById("mensaje").textContent =
        "Te quedan " + intentos + " intentos";

        if(intentos === 0){

            document.getElementById("mensaje").textContent =
            "Fallasteee. No te quedan más intentos";

        }

    }

}

document.getElementById("forgot").onclick = function () {
    document.getElementById("mensaje").textContent =
        "Pobreee, ni modo :(";
}

document.getElementById("facebook-button").onclick = function () {
    document.getElementById("mensaje").textContent =
        "Sesion iniciada con facee :b";
}

document.getElementById("create").onclick = function () {
    document.getElementById("mensaje").textContent =
        "Nuevo usuarioo wuju";
}