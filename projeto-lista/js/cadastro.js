const form = document.getElementById("lista");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("novoItem").value.trim();
  const preco = document.getElementById("preco").value;
  const categoria = document.getElementById("categoria").value.trim();
  const origem = document.getElementById("origem").value.trim();
  const lote = document.getElementById("lote").value;
  const validade = document.getElementById("validade").value.trim();

  let itens = JSON.parse(localStorage.getItem("itens")) || [];

  itens.push({nome, preco, categoria, origem, lote, validade})

  localStorage.setItem("itens", JSON.stringify(itens))

  alert("Item Cadastrado!\u2705")
    form.reset()
})
