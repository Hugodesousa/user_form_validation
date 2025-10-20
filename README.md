# 📝 Formulário de Cadastro de Usuário

Este é um projeto simples de front-end para um formulário de cadastro de usuário, desenvolvido com foco na prática de integração de bibliotecas JavaScript (jQuery) e frameworks de estilização (Bootstrap), além do consumo de APIs externas (ViaCEP) para otimização da experiência do usuário.

## ✨ Funcionalidades

* **Validação de Campos Obrigatórios:** Verifica se todos os campos marcados como obrigatórios estão preenchidos antes de permitir o envio do formulário.
* **Validação de E-mail:** Utiliza expressão regular (Regex) em JavaScript/jQuery para garantir que o e-mail digitado está no formato correto.
* **Preenchimento Automático de Endereço (ViaCEP):** Ao digitar um CEP válido e sair do campo (`blur`), os campos de Rua, Bairro, Cidade e Estado são preenchidos automaticamente através do consumo da API pública ViaCEP.
* **Estilização Responsiva:** O formulário é totalmente estilizado utilizando o framework Bootstrap 5, garantindo uma boa experiência em diferentes tamanhos de tela.

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
| :--- | :--- |
| **HTML5** | Estrutura semântica do formulário. |
| **CSS3** | Estilização customizada (cores, fontes e detalhes visuais). |
| **JavaScript (Puro)** | Lógica principal da aplicação (eventos e controle de fluxo). |
| **jQuery 3.6.0** | Biblioteca utilizada para simplificar a manipulação do DOM e a validação de campos (principalmente o e-mail). |
| **Bootstrap 5** | Framework front-end para estilização e responsividade do layout. |
| **Google Fonts** | Importação da fonte *Poppins* para um design moderno. |
| **ViaCEP API** | Serviço de consulta de CEP para preenchimento automático de endereço. |

## 🚀 Como Rodar o Projeto

Este é um projeto puramente front-end e não requer um servidor de aplicação complexo (como Tomcat, mencionado na descrição original) para a sua execução básica.

1.  **Clone o repositório:**
    ```bash
    git clone [LINK_DO_SEU_REPOSITORIO]
    ```
2.  **Navegue até a pasta do projeto:**
    ```bash
    cd cadUsuario # ou o nome que você deu ao projeto
    ```
3.  **Abra o arquivo `index.html`:**
    Basta dar um duplo clique no arquivo `index.html` no seu explorador de arquivos ou abri-lo diretamente no seu navegador de preferência.

O formulário estará pronto para ser usado, incluindo as validações e o consumo da API ViaCEP.

## ⚙️ Estrutura do Projeto

O projeto é organizado nos seguintes arquivos:

cadUsuario/ ├── index.html # Estrutura principal do formulário (HTML e Bootstrap) ├── style.css # Estilização customizada do layout ├── main.js # Lógica de consumo da API ViaCEP └── validation.js # Lógica de validação do formulário (campos e e-mail)


## 📝 Detalhes da Implementação

### Consumo da API (ViaCEP)

A lógica para buscar o endereço está no arquivo `main.js` e é disparada no evento `blur` (quando o usuário sai do campo) do `input` com `id="cep"`.

```javascript
// main.js - Trecho de código relevante
$("#cep").on("blur", function() {
    // ...
    $.getJSON(`https://viacep.com.br/ws/${cep}/json/`, function(data) {
        // ... preenche os campos
    });
    // ...
});
Validação do Formulário
A validação é executada no arquivo validation.js, no evento de submit do formulário, impedindo o envio padrão (e.preventDefault()) para realizar as checagens:

Validação de Campos Vazios: Percorre todos os campos obrigatórios (required) com a classe .form-control.

Validação de E-mail: Usa a seguinte Expressão Regular para garantir o formato do e-mail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.

Desenvolvido por: [Seu Nome / Seu Contato - Exemplo: João da Silva | LinkedIn]
