
export default class PedidoRepository {
    constructor() {
        this.chave = "pedidoAtual";
    }

    salvar(pedido) {
        localStorage.setItem(
            this.chave,
            JSON.stringify(pedido)
        );
    }

    buscar() {
        const dados = localStorage.getItem(this.chave);

        return dados ? JSON.parse(dados) : null;
    }

    salvarUltimoPedido(total) {
        localStorage.setItem("ultimoPedido", total);
    }

    excluir() {
        localStorage.removeItem(this.chave);
    }
}
