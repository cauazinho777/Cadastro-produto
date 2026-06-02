const relogios = [{
    nome: "Relogio de couro",
    id: 1,
    preco: 100.30,
    quantidade: 20,
    imagem: ""
},

{
    nome: "Relogio Digital",
    id: 2,
    preco: 150.20,
    quantidade: 50,
    imagem: ""
    
},

{
    nome: "Relogio Analogico Rolex",
    id: 3,
    preco: 500,
    quantidade: 25,
    imagem: ""
},


{
    nome: "Relogio Quartz",
    id: 3,
    preoc: 800.20,
    quantidade: 80,
    imagem: ""
}

]


let carrinho = []
function carregarProduto(){
    const listaProduto = document.getElementById("lista-produto");

    listaProduto.innerHTML = "";
    produtos.forEach(function (produto){
        listaProduto.innerHTML += `
        <div class="produto">
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco.toFixed(2)}</p>
        <button onclick="adicionarAoCarrinho(${produto.id})">
        Adicionar ao Carrinho</button>
        </div>;`

    });


  

    
}

function adicionarAoCarrinho(idProduto){
    const produtoEncontrado = produtos.find(function (produto){
        return produto.id === idProduto;

    });

    const itemNoCarrinho = carrinho.find(function (item){
        return item.id === idProduto;

    });

    if (itemNoCarrinho){
        itemNoCarrinho.quantidade.id++;
    } else {
        carrinho.push({
            nome: produtoEncontrado.nome,
            id: produtoEncontrado.id,
            preco: produtoEncontrado.id,
            quantidade: 1
        });
    }
    mostrarCarrinho();
}



function mostrarCarrinho(){
    document.getElementById("area-produtos").classList.add("oculto");
    document.getElementById("area-carrinho").classList.add("oculto");

    renderizarCarrinho();
}

function mostrarProduto(){
    document.getElementById("area-carrinho").classList.add("oculto");
    document.getElementById("area-produtos").classList.add("oculto");

}

function renderizarCarrinho(){
    const listaCarrinho = document.getElementById("area-carrinho");

    listaCarrinho.innerHTML = "";


    if (carrinho.length === 0){
        listaCarrinho.innerHTML = "<p>O carrinho está vazio</p>";
    }

    carrinho.forEach(function (item){
        listaCarrinho.innerHTML += `<div class="item-carrinho">
        <div>
        <h3>${item.nome}</h3>
        <p>Preço: R$  ${item.preco.toFixed(2)}</p>
        <P>Quantidade: ${item.quantidade}</p>
        <p>Subtotal: R$  ${(item.preco * item.quantidade).toFixed(2)}</p>
        </div>
        
        
        
        <idv class+"controles">
        <button onclick="diminuirQuantidade(${item.id})">-</button>
        <button onclick="aumentarQuantidade(${item.id})">+</button>
        <button class="btn-remover" onclick="removerProduto(${item.id})">Remover</button>
        </div>
        </div>
        `;
    });
}



