document.getElementById('formulario').addEventListener('submit', function(event) {
    event.preventDefault();
    const hipotenusa = parseFloat(document.getElementById('hipotenusa').value);
    const cateto = parseFloat(document.getElementById('cateto').value);
    document.getElementById('resultado').textContent = `${pitagoras(hipotenusa, cateto)}`;
});

function borrarResultado() {
    document.getElementById("resultado").textContent = "";
}

document.getElementById('hipotenusa').addEventListener('input', borrarResultado);
document.getElementById('cateto').addEventListener('input', borrarResultado);