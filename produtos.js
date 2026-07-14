const products = [
    {
    name: "Alimento Golden Premium Especial Formula para cão senior de raça pequena sabor frango e arroz 10.1kg",
    img: "Racao1.png",
    price: 126,},
    {
    name: "Ração Quatree Supreme Gatos Castrados Frango 10.1kg",
    img: "Racao2.png",
    price: 170,
    },
    {
    name: "Ração Quatree Supreme Filhotes Pequenos Frango Cães 2,5kg",
    img: "Racao3.png",
    price: 129,
    },
    {
    name: "Ração Premier Nattu Para Gatos Filhotes Sabor Abóbora 1,5 Kg",
    img: "Racao4.png",
    price: 75,
    },
    {
    name: "Comedouro Lento Tigela De Lamber Pet Petisco Brinquedo Preto",
    img: "Brinquedo1.png",
    price: 39,
    },
    {
    name: "Bola Automática Gatos Cães Pet Interativa Led Recarregável",
    img: "Brinquedo2.png",
    price: 23,
    },
    {
    name: "Brinquedo Pra Cachorro Frango Galinha Pet Mordedor Sonoro",
    img: "Brinquedo3.png",
    price: 19,
    },
    {
    name: "Túnel Interativo Pra Gato Colorido Grande Labirinto Dobrável",
    img: "Brinquedo4.png",
    price: 39,
    },
];

const container = document.querySelector(".itens-container");
products.forEach(function (item) {
    const element = document.createElement("div");
    element.classList.add("card");
    element.innerHTML = `<p>Produto: ${item.name}</p><br><p>Preço: R$${item.price},00</p><br>`;
    const image = document.createElement("img")
    
    image.src = item.img
    element.appendChild(image);
    container.appendChild(element);
    
    element.addEventListener("click", function (event) {
    const saveProducts = localStorage.getItem("carrinho");
    const productList = saveProducts ? JSON.parse(saveProducts) : [];
    const message = document.createElement("p");
    message.textContent = `${item.name} foi adicionado no carrinho`;
    element.appendChild(message);

    productList.push(item);
    localStorage.setItem("carrinho", JSON.stringify(productList));

    });
});