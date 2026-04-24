const list = document.querySelector("ul")
const buttonShowAll = document.querySelector(".show-all")
const buttonMapAll = document.querySelector(".map-all") 
const sumAll = document.querySelector(".sum-all")
const filterAll = document.querySelector(".filter-all")

function formatCurrency(value) {
    const newValue = value.toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
    })
    return newValue
}

function showAll(productsArray) {
    let myLi = ""

    productsArray.forEach((product) => {
        myLi += `
            <li>
                <img src=${product.src}>
                <p>${product.name}</p>
                <p class="item-price">${formatCurrency(product.price)}</p>
            </li>
        
        `
    })

    list.innerHTML = myLi

}

function mapAllItems() {
   const newPrices = menuOptions.map(product => ({ 
        ...product, // spread operator para copiar as propriedades do produto original
        price: product.price * 0.9, // dar 10% de desconto
    }))

    showAll(newPrices) // chamar a função showAll para exibir os produtos com os novos preços   
}

const sumAllItems = () => {
    const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0) // acumula o valor total dos preços, começando com 0
    
    list.innerHTML =`
            <li>
                <p>O valor total dos itens é R$ ${formatCurrency(totalValue)}</p>
            </li>
            `
}

function filterAllItems() {
    const filterJustVegan = menuOptions.filter(product => product.vegan) // filtra os produtos veganos

    showAll(filterJustVegan)

}

buttonShowAll.addEventListener("click", () => showAll(menuOptions))
buttonMapAll.addEventListener("click", mapAllItems)
sumAll.addEventListener("click", sumAllItems)
filterAll.addEventListener("click", filterAllItems)






