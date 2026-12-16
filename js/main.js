//--Importa o controlador responsável pelos pedidos.--\\
import PedidoController from "./controllers/PedidoController.js";

console.log("MAIN.JS FOI CARREGADO");

//--Espera o HTML carregar completamente e depois cria uma instância do PedidoController.--\\
document.addEventListener("DOMContentLoaded", () => {
    new PedidoController();
});
