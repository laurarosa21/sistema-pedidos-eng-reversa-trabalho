
import ProdutoFactory from "../factories/ProdutoFactory.js";
import pedidoService from "../services/PedidoService.js";
import PedidoRepository from "../repositories/PedidoRepository.js";

export default class PedidoController {
    constructor() {
        this.repository = new PedidoRepository();

        this.carregarPedidoSalvo();
        this.configurarEventos();
        this.atualizarLista();
    }

    configurarEventos() {
        const adicionar = document.getElementById("adicionar");
        const finalizar = document.getElementById("finalizar");

        adicionar.onclick = () => this.adicionar();
        finalizar.onclick = () => this.finalizar();
    }

    carregarPedidoSalvo() {
        const dados = this.repository.buscar();

        if (dados && Array.isArray(dados.produtos)) {
            pedidoService.carregarPedido(dados);
        }
    }

    adicionar() {
        const nome = document.getElementById("produto").value;
        const quantidade = Number(document.getElementById("qtd").value);

        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            alert("Informe uma quantidade inteira válida.");
            return;
        }

        try {
            const produto = ProdutoFactory.criar(nome, quantidade);

            pedidoService.adicionarProduto(produto);

            this.salvarPedido();
            this.atualizarLista();

            document.getElementById("qtd").value = "";

        } catch (erro) {
            alert(erro.message);
        }
    }

    salvarPedido() {
        const pedido = {
            produtos: pedidoService.obterProdutos(),
            total: pedidoService.calcularTotal()
        };

        this.repository.salvar(pedido);
    }

    atualizarLista() {
        const lista = document.getElementById("lista");

        lista.innerHTML = "";

        pedidoService.obterProdutos().forEach(produto => {
            const li = document.createElement("li");

            li.textContent =
                `${produto.nome} | Qtd: ${produto.quantidade} | R$ ${produto.calcularSubtotal().toFixed(2)}`;

            lista.appendChild(li);
        });

        document.getElementById("total").textContent =
            pedidoService.calcularTotal().toFixed(2);
    }

    finalizar() {
        const total = pedidoService.calcularTotal();

        if (total <= 0) {
            alert("Adicione produtos antes de finalizar o pedido.");
            return;
        }

        const resumo = pedidoService.calcularResumo();

        alert(
            `Total: R$ ${resumo.total.toFixed(2)}\n` +
            `Desconto: R$ ${resumo.desconto.toFixed(2)}\n` +
            `Taxa: R$ ${resumo.taxa.toFixed(2)}\n` +
            `Total final: R$ ${resumo.totalFinal.toFixed(2)}`
        );

        this.repository.salvarUltimoPedido(resumo.totalFinal);
        pedidoService.limparPedido();
        this.repository.excluir();

        this.atualizarLista();
    }

    removerUltimo() {
        pedidoService.removerUltimo();

        this.salvarPedido();
        this.atualizarLista();
    }
}
