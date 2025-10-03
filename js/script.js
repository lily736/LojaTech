// Função para exibir mensagens como Caixa de Diálogo
function showMessage(msg) {
    $("#textoDialog").html(msg);
    $.mobile.changePage("#msgDialog", { transition: "pop" });
}

// Validação simples do formulário de Contato
$(document).on("submit", "#contato", function (e) {
    e.preventDefault();

    // Corrigido: seleção correta dos campos pelo ID
    var name = $("#cname").val().trim();
    var email = $("#cemail").val().trim();
    var msg = $("#cmsg").val().trim();

    if (!name || !email || !msg) {
        showMessage("Preencha todos os campos.");
        return;
    }

    var arroba = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!arroba.test(email)) {
        showMessage("Email inválido.");
        return;
    }

    // Simula envio
    showMessage("Mensagem enviada com sucesso! Em breve entraremos em contato.");
    $(this)[0].reset();
});

// ============================
// Funcões utilitarias
// ============================
// Essa linha retorna o conteúdo do carrinho salvo no navegador como array do objetos, ou um array vazio se não houver nada salvo
function getCarrinho(){
    return JSON.parse(localStorage.getItem("Carrinho"))||[];
}

function salvarCarrinho(Carrinho){
    localStorage.setItem("Carrinho", JSON.stringify(Carrinho));
    const badge = document.getElementById("cart-cout");

    if (badge) badge.textContent = Carrinho.length;
}

// essa função irá formatar o preço do preduto que está como 99.99 para R$ 99,99
function formataBR(valor){
    return valor.toLocaleString("pt-BR", {style: "currency", currency: "BRL" });
}

// ====================================
// Ações no Carrinho
// ===================================

// a função adiciona um produto ao carrinho, aumentando a quantidade se caso existir
function addProduto(nome, preco){
const carrinho = getCarrinho();

//verificar se ja existe o item no carrinho
const itemExistente = carrinho.find(p => p.nome === nome);
if (itemExistente){
    itemExistente.Qtd++;
}else{
    carrinho.push({nome:nome,Qtd:1,Preco:parseFloat(preco)});
    }
    salvarCarrinho(carrinho);
    alert(nome + "adionado ao carrinho!");
    atualizarCarrinho();
}

function limparCarrinho() {
    salvarCarrinho([]);
    atualizarCarrinho();
    
}

function finalizarCompra(){
    let carrinho = getCarrinho();

    if(carrinho.length === 0){
        alert("seu carrinho está vázio");
        return;
    }
    alert("✅ Compra Finalizada com Sucesso!!")
    salvarCarrinho([]); //limpar carrinho
    atualizarCarrinho();
}
// ========================
// Atualizar
// ========================