# Sistema de Pedidos — Engenharia Reversa

## 🎓 Disciplina
Arquitetura de Sistemas  
**Professor:** Dr. Renato William Rodrigues de Souza  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Instituição:** IFCE — Campus Boa Viagem

## Sobre o Projeto

Este projeto consiste em um sistema de pedidos desenvolvido com HTML, CSS e JavaScript. O objetivo foi realizar a análise e refatoração de um sistema existente, melhorando sua organização, arquitetura e separação de responsabilidades.

## Problemas identificados

Durante a análise do código original, foram identificados os seguintes problemas:

- Baixa coesão entre as funcionalidades.
- Alto acoplamento entre partes do sistema.
- Falta de separação de responsabilidades.
- Organização inadequada dos arquivos.
- Dificuldade de manutenção e evolução do código.

## Melhorias realizadas

O sistema foi reorganizado em módulos, separando as responsabilidades de cada parte.

### Nova estrutura

```text
projeto/
├── index.html
├── style.css
└── js/
    ├── main.js
    ├── models/
    │   ├── Produto.js
    │   └── Pedido.js
    ├── factories/
    │   ├── ProdutoFactory.js
    │   └── PedidoFactory.js
    ├── services/
    │   └── PedidoService.js
    ├── repositories/
    │   └── PedidoRepository.js
    └── controllers/
        └── PedidoController.js
```

### Separação de responsabilidades

- **Models:** representam os dados e as regras principais de Produto e Pedido.
- **Factories:** responsáveis pela criação dos objetos.
- **Services:** concentram a lógica de gerenciamento dos pedidos.
- **Repositories:** responsáveis pela persistência dos dados utilizando LocalStorage.
- **Controllers:** fazem a comunicação entre a interface e as funcionalidades do sistema.
- **Main:** realiza a inicialização da aplicação.

## Padrões de Projeto aplicados

### Factory

Foi utilizado o padrão Factory para centralizar a criação de objetos, evitando que a lógica de instanciação fique espalhada pelo sistema.

Foram criadas duas classes:
- ProdutoFactory
- PedidoFactory

### Singleton

O padrão Singleton foi aplicado na classe PedidoService para garantir que o sistema utilize uma única instância responsável pelo gerenciamento do pedido atual.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES Modules)
- Git
- GitHub
- LocalStorage

## Como executar o projeto

1. Clone ou baixe o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Execute o projeto utilizando um servidor HTTP local.
4. Abra o endereço disponibilizado pelo servidor no navegador.

## Versionamento

O Git foi utilizado para acompanhar as alterações realizadas durante o processo de refatoração, mantendo o histórico de desenvolvimento do projeto.

## Objetivo final

Aplicar conceitos de Engenharia Reversa, Arquitetura de Software, Design de Software e padrões de projeto, tornando o sistema mais organizado, modular e fácil de manter.
