
import Pedido from "../models/Pedido.js";

export default class PedidoFactory {
    static criar() {
        return new Pedido();
    }
}
