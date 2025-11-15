# 🕸️ Spider-Verse Explorer - Projeto Front-End

Este projeto é uma aplicação web desenvolvida para consumir dados de uma API pública e exibir personagens relacionados ao universo Homem-Aranha de forma dinâmica.

Desenvolvido para o curso de Web Programming for Front End (UniFECAF).

## 🛠️ Tecnologias Utilizadas

A aplicação foi construída exclusivamente com tecnologias Front-End puras, sem o uso de frameworks ou bibliotecas.

* **HTML5:** Estruturação da página.
* **CSS3:** Estilização e responsividade da interface.
* **JavaScript (ES6+):** Consumo da API, manipulação do DOM e criação dinâmica dos elementos (Cards).

## 🚀 Funcionalidades Principais

* **Consumo de API:** Utiliza a Super Hero API para obter dados em tempo real dos personagens.
* **Geração Dinâmica de Cards:** Os cards de personagens são criados e inseridos no HTML automaticamente via JavaScript (`fetch`, `createElement`, `appendChild`).
* **Interface Responsiva:** Layout organizado e com estética coerente ao tema do Homem-Aranha.

## ⚙️ Como Rodar o Projeto

1.  **Clone o Repositório:** `git clone [SEU_LINK_DO_REPOSITORIO]`
2.  **Abra o Arquivo:** Abra o arquivo `codigo.html` diretamente no seu navegador.
3.  **Configuração da API:**
    * Para garantir o funcionamento, você deve obter um token de acesso da Super Hero API.
    * Substitua o valor da constante `ACCESS_TOKEN` no arquivo `carregarDados.js` pelo seu token real.

## 🔗 Estrutura do Projeto

* `codigo.html`: Estrutura principal da página.
* `styles.css`: Definições de estilo (CSS puro).
* `carregarDados.js`: Contém a lógica de consumo da API (`fetch`) e a manipulação do DOM para criar e exibir os cards.
