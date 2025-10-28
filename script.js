window.onload = function() {
    const produtosContainer = document.getElementById('lista-produtos');
    
    // Carregar produtos do arquivo JSON
    fetch('produtos.json')
        .then(response => response.json())
        .then(produtos => {
            produtos.forEach(produto => {
                const produtoDiv = document.createElement('div');
                produtoDiv.classList.add('produto');
                
                produtoDiv.innerHTML = `
                    <img src="${produto.imagem}" alt="${produto.nome}">
                    <h3>${produto.nome}</h3>
                    <p>${produto.descricao}</p>
                    <p><strong>R$ ${produto.preco.toFixed(2)}</strong></p>
                    <button>Adicionar ao Carrinho</button>
                `;
                
                produtosContainer.appendChild(produtoDiv);
            });
        })
        .catch(error => {
            console.error('Erro ao carregar os produtos:', error);
        });
};
