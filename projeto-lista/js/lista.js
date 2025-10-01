const tabela = document.getElementById("tabela")
const btnOrdenar = document.getElementById("ordenar");
const btnLimpar = document.getElementById("limpar");

function carregarItens(){
    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    tabela.innerHTML = ""
    itens.forEach((item, index) => {
        tabela.innerHTML += `
        <tr class="bg-slate-100 text-center">
            <td class="py-2 px-2 border border-purple-400">${item.nome}</td>
            <td class="py-2 px-2 border border-purple-400">${item.preco}</td>
            <td class="py-2 px-2 border border-purple-400">${item.categoria}</td>
            <td class="py-2 px-2 border border-purple-400">${item.origem}</td>
            <td class="py-2 px-2 border border-purple-400">${item.lote}</td>
            <td class="py-2 px-2 border border-purple-400">${item.validade}</td>
            <td class="py-2 px-2 border border-purple-400">
            <button onclick="editarItem(${index})" class="bg-yellow-300 text-white px-4 py-1 rounded hover:bg-yellow-500 ">Editar</button>
            <button onclick="excluirItem(${index})" class="bg-orange-400 text-white px-3 py-1 rounded hover:bg-orange-600">Excluir</button>
            </td>
        </tr>
        `
    });
}
carregarItens();




function editarItem(index){
    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    const item = itens[index];

    const novoNome = prompt("Nome:", item.nome);
    const novoPreco = prompt("Preço:", item.preco);
    const novaCategoria = prompt("Categoria:", item.categoria);
    const novaOrigem = prompt("Origem:", item.origem);
    const novoLote = prompt("Lote:", item.lote);
    const novaValidade = prompt("Validade:", item.validade);

    if(novoNome && novoPreco && novaCategoria && novaOrigem && novoLote && novaValidade){
        itens[index] = {
            
            nome: novoNome,
            preco: novoPreco,
            categoria: novaCategoria,
            origem: novaOrigem,
            lote: novoLote,
            validade: novaValidade
        };
        localStorage.setItem("itens", JSON.stringify(itens));
        alert("Item atualizado!\u2705")
        carregarItens();
    }};


function excluirItem(index){
    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    if(confirm("Deseja excluir este item?")){
        itens.splice(index, 1);
        localStorage.setItem("itens", JSON.stringify(itens));
        alert("Item excluído! \u2705")
        carregarItens();
    }
}



btnOrdenar.addEventListener("click", () => {
    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    itens.sort((a, b) => a.nome.localeCompare(b.nome));
    localStorage.setItem("itens", JSON.stringify(itens));
    carregarItens();
});


btnLimpar.addEventListener("click", () => {
    if(confirm("Deseja limpar a lista?")) {
        localStorage.removeItem("itens");
        carregarItens();
    }
});


