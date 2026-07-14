const form = document.getElementById("register");

form.addEventListener ("submit", function (event){
    event.preventDefault();
    const tutorName = document.getElementById("tutorName").value;
    const tel = document.getElementById("tel").value;
    const address = document.getElementById("address").value;
    const date = document.getElementById("date").value;

    const petName = document.getElementById("petName").value;
    const age = document.getElementById("age").value;
    const size = document.getElementById("size").value;

    const cliente = {
        tutorName,
        tel,
        address,
        date,
        petName,
        age,
        size,
    }

    console.log(cliente);

    const saveData = localStorage.getItem("clientes");
    const listaClientes = saveData ? JSON.parse(saveData) : [];
    listaClientes.push(cliente)
    localStorage.setItem("clientes", JSON.stringify(listaClientes));
    form.reset();
});