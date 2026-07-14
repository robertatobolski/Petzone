const saveData = localStorage.getItem("clientes");
const listaClientes = saveData ? JSON.parse(saveData) : [];
const container = document.querySelector(".cards-container");

const modalTutor = document.getElementById("modal-tutor");
const modalTel = document.getElementById("modal-tel");
const modalAddress = document.getElementById("modal-address");
const modalDate = document.getElementById("modal-date");

const modalPet = document.getElementById("modal-pet")
const modalAge = document.getElementById("modal-age");
const modalSize = document.getElementById("modal-size");
const modal = document.getElementById("modal");


listaClientes.forEach(function (item) {
    const element = document.createElement("div");
    element.classList.add("card");
    element.innerHTML  = `<p>Nome: ${item.petName}</p> <p>Data do atendimento: ${item.date}</p>`;
    container.appendChild(element);
    
    element.addEventListener("click", function (event) {
        modalTutor.textContent = `${item.tutorName}`;
        modalTel.textContent = `${item.tel}`;
        modalAddress.textContent = `${item.address}`;
        modalDate.textContent = `${item.date}`;
        modalPet.textContent = `${item.petName}`;
        modalAge.textContent = `${item.age}`;
        modalSize.textContent = `${item.size}`;
        modal.classList.add("show");
    });
});
//localStorage.clear() --> ressetar no console
        
const close = document.querySelector(".close-modal");

close.addEventListener("click", function (event) {
    modal.classList.remove("show");
});