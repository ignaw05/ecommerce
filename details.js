const details = document.getElementById("details")
let prod = null

prod = JSON.parse(window.localStorage.getItem('selectedProd'))

const getProd = async () => {
    const id = window.location.href.split("id=")
    console.log(id[1])
    prod = await fetch(`https://fakestoreapi.com/products/${id[1]}`)
        .then(res => res.json())
        .then(product => {
            console.log(product)
            prod = product;})
}


console.log(prod)
details.innerHTML = `
<div class="row">
    <div class="col-md-6">
        <img src="${prod.image}" class="details-image" alt="${prod.title}">
    </div>
    <div class="col-md-6">
        <h2 class="details-title">${prod.title}</h2>
        <p class="details-description">${prod.description}</p>
        <div class="alert alert-info" role="alert">
            <strong>Precio:</strong> $${prod.price}
        </div>
        <div class="alert alert-success" role="alert">
            <strong>Categoría:</strong> ${prod.category}
        </div>
    </div>
</div>
`