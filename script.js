var botaoRegistrar = document.getElementById('buttonRegistrar');
var checkboxFoto = document.getElementById('usarFoto');
var areaCamera = document.getElementById('cameraArea');
var resultado = document.getElementById('resultado');

var video = document.getElementById('video');
var canvas = document.getElementById('canvas');
var imagem = document.getElementById('preview');

var botaoFoto = document.getElementById('buttonFoto');
var botaoConfirmar = document.getElementById('buttonConfirmarFoto');

var streamCamera = null;
var fotoRegistro = '';

function podeRegistrar() {
    var ultimoRegistro = localStorage.getItem('ultimoRegistro');

    if (ultimoRegistro === null) {
        return true;
    }

    var agora = Date.now();
    var diferenca = agora - Number(ultimoRegistro);

    if (diferenca < 60000) {
        return false;
    }

    return true;
}

checkboxFoto.onchange = function () {

    if (checkboxFoto.checked === true) {
        areaCamera.style.display = 'block';

        navigator.mediaDevices.getUserMedia({ video: true })
            .then(function (stream) {
                streamCamera = stream;
                video.srcObject = stream;
            })
            .catch(function () {
                checkboxFoto.checked = false;
            });

    } else {
        areaCamera.style.display = 'none';

        if (streamCamera !== null) {
            var trilhas = streamCamera.getVideoTracks();
            trilhas[0].stop();
            streamCamera = null;
            video.srcObject = null;
        }

        imagem.src = '';
        fotoRegistro = '';
    }
};

botaoRegistrar.onclick = function () {

    if (checkboxFoto.checked === true) {
        return;
    }

    var agora = new Date();
    var permitido = podeRegistrar();

    if (permitido === true) {

        localStorage.setItem('ultimoRegistro', Date.now());

        resultado.innerHTML =
            '<p><strong>REGISTRO REALIZADO</strong></p>' +
            '<p>Data: ' + agora.toLocaleDateString() + '</p>' +
            '<p>Hora: ' + agora.toLocaleTimeString() + '</p>';

    } else {

        resultado.innerHTML =
            '<p><strong>REGISTRO REALIZADO ANTES DE 1 MINUTO DO ÚLTIMO REGISTRO - DESCONSIDERADO</strong></p>' +
            '<p>Data: ' + agora.toLocaleDateString() + '</p>' +
            '<p>Hora: ' + agora.toLocaleTimeString() + '</p>';
    }
};

botaoFoto.onclick = function () {

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    var contexto = canvas.getContext('2d');
    contexto.drawImage(video, 0, 0);

    fotoRegistro = canvas.toDataURL('image/png');
    imagem.src = fotoRegistro;
};

botaoConfirmar.onclick = function () {

    if (fotoRegistro === '') {
        return;
    }

    var agora = new Date();
    var permitido = podeRegistrar();

    if (permitido === true) {

        localStorage.setItem('ultimoRegistro', Date.now());

        resultado.innerHTML =
            '<p><strong>REGISTRO REALIZADO COM FOTO</strong></p>' +
            '<p>Data: ' + agora.toLocaleDateString() + '</p>' +
            '<p>Hora: ' + agora.toLocaleTimeString() + '</p>' +
            '<img src="' + fotoRegistro + '" width="200">';

    } else {

        resultado.innerHTML =
            '<p><strong>REGISTRO REALIZADO ANTES DE 1 MINUTO DO ÚLTIMO REGISTRO - DESCONSIDERADO</strong></p>' +
            '<p>Data: ' + agora.toLocaleDateString() + '</p>' +
            '<p>Hora: ' + agora.toLocaleTimeString() + '</p>' +
            '<img src="' + fotoRegistro + '" width="200">';
    }
};
