// Capturando os elementos pelos IDs e tags
let titulo = document.getElementById("titulo");
let listaNaoOrdenada = document.querySelector("ul");
let link = document.querySelector("a");
let listaOrdenada = document.getElementById("lista-ordenada");

// Adicionando conteúdo textual com .innerText
titulo.innerText = "Título do Projeto - Manipulação DOM";
link.innerText = "Visite o site da Proz Educação";

// Adicionando itens na lista não ordenada com .innerHTML (3 itens simples)
listaNaoOrdenada.innerHTML = `
    <li>Primeiro item</li>
    <li>Segundo item</li>
    <li>Terceiro item</li>
`;

// Adicionando itens na lista ordenada com links (3 itens com links)
listaOrdenada.innerHTML = `
    <li><a href="https://google.com">Google</a></li>
    <li><a href="https://github.com">GitHub</a></li>
    <li><a href="https://stackoverflow.com">Stack Overflow</a></li>
`;