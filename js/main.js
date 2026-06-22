function cargarProductos() {
    fetch('productos.json')
        .then(response => response.json())
        .then(productos => {
            const grid = document.getElementById('productosGrid');
            if(!grid) return;
            
            grid.innerHTML = productos.map(p => `
                <div class="producto-card">
                    <div class="producto-imagen">
                        <img src="img/${p.imagen_url || 'placeholder.jpg'}" alt="${escapeHtml(p.nombre)}" onerror="this.src='img/placeholder.jpg'">
                    </div>
                    <div class="producto-info">
                        <h3>${escapeHtml(p.nombre)}</h3>
                        <p>${escapeHtml(p.descripcion.substring(0, 80))}...</p>
                        <div class="precio">$${parseFloat(p.precio).toFixed(2)} MXN</div>
                        <div class="stock">Stock: ${p.stock}</div>
                        <button class="btn" onclick="agregarAlCarrito(${p.id}, '${escapeHtml(p.nombre)}', ${p.precio}, ${p.stock})">Agregar al Carrito</button>
                    </div>
                </div>
            `).join('');
        })
        .catch(error => {
            console.error('Error:', error);
            document.getElementById('productosGrid').innerHTML = '<p style="color:red;">Error al cargar productos</p>';
        });
}