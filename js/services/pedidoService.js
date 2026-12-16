
import PedidoFactory from "../factories/PedidoFactory.js";
import ProdutoFactory from "../factories/ProdutoFactory.js";

class PedidoService {
    constructor() {
        if (PedidoService.instancia) {
            return PedidoService.instancia;
        }

        this.pedidoAtual = PedidoFactory.criar();

        PedidoService.instancia = this;
    }

    adicionarProduto(produto) {
        this.pedidoAtual.adicionarProduto(produto);
    }

    obterProdutos() {
        return this.pedidoAtual.produtos;
    }

    calcularTotal() {
        return this.pedidoAtual.calcularTotal();
    }

    removerUltimo() {
        this.pedidoAtual.removerUltimo();
    }

    calcularResumo() {
        const total = this.calcularTotal();

        let desconto = 0;

        if (total > 100) {
            desconto = total * 0.20;
        } else if (total > 50) {
            desconto = total * 0.10;
        }

        const taxa = total * 0.05;
        const totalFinal = total - desconto + taxa;

        return {
            total,
            desconto,
            taxa,
            totalFinal
        };
    }

    carregarPedido(dados) {
        const novoPedido = PedidoFactory.criar();

        dados.produtos.forEach(item => {
            const produto = ProdutoFactory.criar(
                item.nome,
                item.quantidade
            );

            novoPedido.adicionarProduto(produto);
        });

        this.pedidoAtual = novoPedido;
    }

    limparPedido() {
        this.pedidoAtual = PedidoFactory.criar();
    }
}

PedidoService.instancia = null;

const pedidoService = new PedidoService();

export default pedidoService;
