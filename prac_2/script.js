document.getElementById('formulario').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const apellidos = document.getElementById('apellidos').value.trim();
    const edad = parseInt(document.getElementById('edad').value);
    
    if (!nombre || !apellidos) {
        alert('El nombre y los apellidos no pueden estar vacíos.');
        return;
    }
    
    if (isNaN(edad) || edad <= 0) {
        alert('La edad debe ser un número positivo mayor a 0.');
        return;
    }
    
    document.getElementById('mostrarNombre').textContent = nombre;
    document.getElementById('mostrarApellidos').textContent = apellidos;
    document.getElementById('mostrarEdad').textContent = edad;
    
    document.getElementById('datos').style.display = 'block';
});

document.getElementById('cerrar').addEventListener('click', function() {
    document.getElementById('datos').style.display = 'none';
    document.getElementById('formulario').reset();
    document.getElementById('nombre').focus();
});