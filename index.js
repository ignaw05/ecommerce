const container = document.getElementById("container")
const buscador = document.getElementById("buscador")
const categoriasSelect = document.getElementById("categorias")
const orden = document.getElementById("orden")
const butPrecioDes = document.getElementById("buscPrecioDes")
const butPrecioAlf = document.getElementById("buscPrecioAlf")
const carritoSection = document.getElementById("carrito")
const carritoTotal = document.getElementById("carrito-total")
const carritoItems = document.getElementById("carrito-items")
const carritoTotalMonto = document.getElementById("carrito-total-monto")

let productos = JSON.parse(window.localStorage.getItem('productos')) || [];
let carrito = {};

const goToProdDetails = (prodId) => {
    let prod = productos.find(p => p.id === prodId)
    window.localStorage.setItem('selectedProd',JSON.stringify(prod))
    window.location.href = `details.html?id=${prodId}`
}

const renderProducts = products => {
    let content = ''
    container.innerHTML = content
    products.forEach( prod => {
        content += `
        <div class="card" style="width: 18rem;">
            <img class="card-image-top" src=${prod.image}>
            <div class="card-body">
                <h3 class="card-title"><a href="#" onclick="goToProdDetails(${prod.id})">${prod.title}</a></h3>
                <h4 class="card-subtitle mb-2 text-body-secondary">$${prod.price}</h4>
                <button type="button" class="btn btn-primary btn-sm" onclick="agregarAlCarrito(${prod.id})">Añadir al carrito</button>
            </div>
        </div>`
    });
    container.innerHTML += content
}

const getCategorias = () => {
    const categorias = productos.map(p => p.category)
    const categoriasSinrep = [...new Set(categorias)];
    let content = ''
    categoriasSinrep.forEach(cat => {
        content += `<option>${cat}</option>`
    })
    categoriasSelect.innerHTML += content

}

const actualizarCarrito = () => {
    let html = '';
    let total = 0;
    
    // Si el carrito está vacío
    if (Object.keys(carrito).length === 0) {
        html = '<div class="carrito-vacio"><p>El carrito está vacío</p></div>';
        carritoItems.innerHTML = html;
        carritoTotalMonto.textContent = '$0.00';
        carritoSection.classList.remove('activo');
        carritoTotal.classList.remove('activo');
    } else {
        // Renderizar items del carrito
        Object.keys(carrito).forEach(prodId => {
            const item = carrito[prodId];
            const subtotal = item.price * item.cantidad;
            total += subtotal;
            
            html += `
            <div class="carrito-item">
                <div class="carrito-item-titulo">${item.title}</div>
                <div class="carrito-item-precio">$${item.price.toFixed(2)}</div>
                <div class="carrito-item-cantidad">
                    <button onclick="cambiarCantidad(${prodId}, -1)">−</button>
                    <input type="number" value="${item.cantidad}" readonly>
                    <button onclick="cambiarCantidad(${prodId}, 1)">+</button>
                </div>
                <div style="font-weight: 600; color: #2c3e50; margin-bottom: 10px;">Subtotal: $${subtotal.toFixed(2)}</div>
                <button class="carrito-eliminar" onclick="eliminarDelCarrito(${prodId})">Eliminar</button>
            </div>
            `;
        });
        
        carritoItems.innerHTML = html;
        carritoTotalMonto.textContent = '$' + total.toFixed(2);
        
        // Mostrar el carrito y el total
        carritoSection.classList.add('activo');
        carritoTotal.classList.add('activo');
    }
}

const agregarAlCarrito = (prodId) => {
    let prod = productos.find(p => p.id === prodId);
    
    if (carrito[prodId]) {
        // Si ya existe, aumentar cantidad
        carrito[prodId].cantidad += 1;
    } else {
        // Si no existe, agregarlo
        carrito[prodId] = {
            id: prod.id,
            title: prod.title,
            price: prod.price,
            image: prod.image,
            cantidad: 1
        };
    }
    
    actualizarCarrito();
}

const cambiarCantidad = (prodId, cambio) => {
    if (carrito[prodId]) {
        carrito[prodId].cantidad += cambio;
        
        if (carrito[prodId].cantidad <= 0) {
            eliminarDelCarrito(prodId);
        } else {
            actualizarCarrito();
        }
    }
}

const eliminarDelCarrito = (prodId) => {
    delete carrito[prodId];
    actualizarCarrito();
}

buscador.addEventListener("input", (e) => {
    const buscado = e.target.value;
    const productosFiltrados = productos.filter(product => product.title.toLowerCase().includes(buscado.toLowerCase()))
    renderProducts(productosFiltrados)
    
})

categoriasSelect.addEventListener("change", (e) => {
    const buscado = e.target.value;
    if (buscado === 'todas') {
        renderProducts(productos)
    } else {
        console.log(buscado)
        const productosFiltrados = productos.filter(product => product.category.toLowerCase().includes(buscado.toLowerCase()))
        renderProducts(productosFiltrados)
    }
})

orden.addEventListener("change",(e) => {
    const buscado = e.target.value
    if (buscado === 'buscPrecioAsc') {
        prodOrder = productos.sort((a,b) => a.price - b.price)
    } else if (buscado === 'buscPrecioDes'){
        prodOrder = productos.sort((a,b) => b.price - a.price)
    } else if (buscado === 'buscPrecioAlf'){
            prodOrder = productos.sort(function (a, b) {
            if (a.title < b.title) {
                return -1;
            }
            if (a.title > b.title) {
                return 1;
            }
            return 0;
            })

    } else {
        prodOrder = productos.sort(function (a, b) {
            if (a.title > b.title) {
                return -1;
            }
            if (a.title < b.title) {
                return 1;
            }
            return 0;
            })
    }
    renderProducts(prodOrder)
})




if (productos.length === 0){
    fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(products => {
        productos = products;
        window.localStorage.setItem('products',JSON.stringify(productos))
        renderProducts(products)
    getCategorias()})
}


