
export default class Pedido {
    constructor() {
        this.produtos = [];
    }

    adicionarProduto(produto) {
        this.produtos.push(produto);
    }

    removerUltimo() {
        this.produtos.pop();
    }

    calcularTotal() {
        return this.produtos.reduce(
            (total, produto) => total + produto.calcularSubtotal(),
            0
        );
    }

    limpar() {
        this.produtos = [];
    }
}
