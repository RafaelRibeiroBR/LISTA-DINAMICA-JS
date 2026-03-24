/*
Starter da Aula 4

Construa a logica do zero, seguindo o EXERCICIO.md.

Ordem sugerida:
1. Selecionar os elementos do DOM.
2. Criar a funcao validateTitle(title).
3. Criar o array items e o contador nextId.
4. Criar a funcao createStudyItem(item).
5. Tratar o submit do formulario.
6. Tratar o click da lista para remover itens com delegacao.

Meta da aula:
- formulario
- lista dinamica
- validacao simples
- uso de dataset
- delegacao de eventos
*/

//arrays paara os itens
//contador simples para gerenciar ids unicos
const items = [];
let nextId = 1;

//utilizamos selector do DOM para localizar os elementos principais da pagina

const form = document.getElementById('study-form');
const input = document.getElementById('study-input');
const feedback = document.getElementById('feedback');
const list = document.getElementById('study-list');
const empetyState = document.getElementById('empty-state');

//funções utilitarias, para separar pequenas responsabilidades

//mostra a mensagem para o usuario, aplicado variacao visual de sucesso ou erro quando necessario 
function setFeedback(message, type = "") {
    feedback.textContent = message;
    feedback.classList = "feedback";
    if (type) {
        feedback.classList.add(`feedback--${type}`);
    }
}

//retorna mensagem de erro se o titulo for invalido
//ou retorna string vazia quando estiver tudo certo
function validateTitle(title) {
    if (title.length === 0) {
        return "Digite uma atividade";
    }
    if (title.length < 3) {
        return "Utilize pelo menos 3 caracteres";
    }
    return "";
}

/*
createStudyItem
-transforma um do array em um elemento de <li>
-salva o id em dataset para descobrirmos depois qual o item a se remover
*/
function createStudyItem(item) {
    const li = document.createElement("li");
    li.className = "study-item";
    li.dataset.id = String(item.id);

    const title = document.createElement("p");
    title.className = "study-item__title";
    title.textContent = item.title;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = " btn btn--danger";
    removeButton.textContent = "Remover";
    removeButton.dataset.action = "remove";

    li.append(title, removeButton);

    return li;
}

//renderização que atualiza a tela cim base no array items
function renderList() {
    list.replaceChildren();

    if (items.length === 0) {
        empetyState.hidden = false;
    }

    empetyState.hidden = true;

    items.forEach((item) => {
        list.appendChild(createStudyItem(item));
    });
}

//trabalhar o eventos
//reagir ao formulario e aos clientes

/*
handleFormSubmit
impede o recarregamento
le o texto do input
valida
adicionar novo item no array
limpa e redesenhar a lista
*/
function handleFormSubmit(event) {
    event.preventDefault();

    const title = input.value.trim();
    const errorMessage = validateTitle(title);

    if (errorMessage) {
        setFeedback(errorMessage, "error");
        return;
    }

    items.unshift({
        id: nextId,
        title,
    });
    nextId++;
    form.reset();
    input.focus();
    setFeedback("item adicionado com sucesso!", "success");
    renderList();
}

/*
handleListClick
usa delegacao para ouvir todos os botoes de remover com um unico listener
descobre o item clicado pela data-id salvo em <li>
*/

function handleListClick(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) {
        return;
    }

    const itemElement = button.closest(".study-item");

    if (!itemElement) {
        return;
    }

    const itemId = Number(itemElement.dataset.id);

    const index = items.findIndex((item) => item.id === itemId);

    if (index === -1) {
        return;
    }
    
    const removeTitle = items[index].title;

    items.splice(index, 1);
    setFeedback(`item removido: ${removeTitle}.`, "success");
    renderList();
}

//ligar os eventos e primeira renderização

form.addEventListener("submit", handleFormSubmit);
list.addEventListener("click", handleListClick);

input.addEventListener("input", () => {
    if (feedback.classList.contains("feedback--error")) {
        setFeedback("");
    }
});

renderList();




