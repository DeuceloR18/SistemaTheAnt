// Arreglo global para almacenar los productos añadidos temporalmente
let cuenta = [];

// Función para registrar un nuevo platillo, bebida o postre
function agregarItem() {
    const tipo = document.getElementById('tipo').value;
    const nombre = document.getElementById('nombre').value.trim();
    const precio = parseFloat(document.getElementById('precio').value);
    const cantidad = parseInt(document.getElementById('cantidad').value);

    // Validación de datos de entrada
    if (!nombre || isNaN(precio) || isNaN(cantidad) || cantidad < 1) {
        alert('Por favor, ingresa una descripción válida y asegúrate de que el precio y cantidad sean correctos.');
        return;
    }

    const item = {
        tipo,
        nombre,
        precio,
        cantidad,
        subtotal: precio * cantidad
    };

    cuenta.push(item);
    actualizarInterfaz();
    
    // Dejar los campos listos para el próximo producto
    document.getElementById('nombre').value = '';
    document.getElementById('precio').value = '';
    document.getElementById('cantidad').value = '1';
    document.getElementById('nombre').focus();
}


/*
// Función para recalcular los totales e imprimir la tabla en pantalla
function actualizarInterfaz() {
    const tabla = document.getElementById('detalle-tabla');
    tabla.innerHTML = '';
    let total = 0;

    cuenta.forEach((item) => {
        total += item.subtotal;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.cantidad}</td>
            <td>
                <strong>${item.nombre}</strong> <small style="color: gray;">(${item.tipo})</small><br>
                <small style="color: #8B5A2B;">U: Q ${item.precio.toFixed(2)}</small>
            </td>
            <td class="num">Q ${item.subtotal.toFixed(2)}</td>
        `;
        tabla.appendChild(row);
    });

    document.getElementById('gran-total').textContent = total.toFixed(2);
}*/
// Función para recalcular los totales e imprimir la tabla en pantalla
function actualizarInterfaz() {
    const tabla = document.getElementById('detalle-tabla');
    tabla.innerHTML = '';
    let total = 0;

    cuenta.forEach((item) => {
        total += item.subtotal;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.cantidad}</td>
            <td>
                <strong>${item.nombre}</strong><br>
                <small style="color: #8B5A2B;">U: Q ${item.precio.toFixed(2)}</small>
            </td>
            <td class="num">Q ${item.subtotal.toFixed(2)}</td>
        `;
        tabla.appendChild(row);
    });

    document.getElementById('gran-total').textContent = total.toFixed(2);
}






// Genera un texto limpio con el resumen del consumo para los envíos
function generarTextoFactura() {
    if (cuenta.length === 0) return "";
    
    let texto = `*The Ant Farmhouse Cafe*\n`;
    texto += `Detalle de su consumo:\n`;
    texto += `---------------------------------\n`;
    
    let total = 0;
    cuenta.forEach(item => {
        // Se incluye el desglose detallado con el precio unitario (c/u)
        texto += `${item.cantidad}x ${item.nombre} (Q ${item.precio.toFixed(2)} c/u) - Q ${item.subtotal.toFixed(2)}\n`;
        total += item.subtotal;
    });
    
    texto += `---------------------------------\n`;
    texto += `*Total a Pagar: Q ${total.toFixed(2)}*\n\n`;
    texto += `¡Gracias por tu preferencia! 🐜☕`;
    return texto;
}

// Abre la API de WhatsApp con el mensaje preconfigurado
function enviarWhatsApp() {
    const texto = generarTextoFactura();
    if (!texto) return alert('La cuenta está vacía.');

    const telefono = document.getElementById('telefono').value.trim();
    if (!telefono) return alert('Por favor, ingresa el número de WhatsApp del cliente.');

    const numLimpio = telefono.replace(/[^0-9]/g, '');
    const url = `https://api.whatsapp.com/send?phone=${numLimpio}&text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
}

// Abre el cliente de correo por defecto
function enviarCorreo() {
    const texto = generarTextoFactura();
    if (!texto) return alert('La cuenta está vacía.');

    const correo = document.getElementById('correo').value.trim();
    if (!correo) return alert('Por favor, ingresa el correo electrónico del cliente.');

    const asunto = "Tu consumo en The Ant Farmhouse Cafe";
    const textoCorreo = texto.replace(/\*/g, ''); // Quita los asteriscos de negrita
    
    const url = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(textoCorreo)}`;
    window.open(url, '_blank');
}

// Función para lanzar el menú de impresión/guardado de PDF del navegador
function generarPDF() {
    if (cuenta.length === 0) {
        alert('La cuenta está vacía. Agrega productos primero.');
        return;
    }
    window.print();
}

// Resetea el estado completo para recibir a un nuevo cliente
function limpiarTodo() {
    if (confirm('¿Seguro que deseas limpiar la cuenta actual? Todo se borrará.')) {
        cuenta = [];
        actualizarInterfaz();
        document.getElementById('telefono').value = '';
        document.getElementById('correo').value = '';
    }
}