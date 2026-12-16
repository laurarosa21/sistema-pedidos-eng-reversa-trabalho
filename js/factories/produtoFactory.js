
import Produto from "../models/Produto.js";

export default class ProdutoFactory {
    static criar(nome, quantidade) {
        const precos = {
            pastel: 5,
            caldo: 7,
            refrigerante: 4,
            suco: 6
        };

        if (!Object.prototype.hasOwnProperty.call(precos, nome)) {
            throw new Error("Produto não encontrado.");
        }

        return new Produto(nome, precos[nome], quantidade);
    }
}
