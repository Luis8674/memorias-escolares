const redacoes = [
    "Redação 1",
    "Redação 2",
    "Redação 3",
    "Redação 4",
    "Redação 5",
    "Redação 6",
    "Redação 7",
    "Redação 8",
    "Redação 9",
    "Redação 10",
    "Redação 11",
    "Redação 12",
    "Redação 13",
    "Redação 14",
    "Redação 15",
    "Redação 16",
    "Redação 17"
];

const lista = document.getElementById("lista-redacoes");

redacoes.forEach((titulo, indice) => {

    const card = document.createElement("div");

    card.classList.add("card-redacao");

    card.innerHTML = `
        <h3>${indice + 1}. ${titulo}</h3>
        <p>Clique para editar esta redação posteriormente.</p>
    `;

    card.addEventListener("click", () => {
        alert(
            "Esta é a " + titulo +
            ".\n\nO conteúdo poderá ser adicionado posteriormente."
        );
    });

    lista.appendChild(card);

});
