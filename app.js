// Aguarda o DOM estar pronto (script está no final do body, então já está)
let input = document.getElementById("tarefaInput");
let lista = document.getElementById("listaTarefas");
let contador = document.getElementById("contador");
let mensagemVazio = document.getElementById("mensagemVazio");

// Carrega tarefas salvas no localStorage ao iniciar
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Renderiza as tarefas salvas ao carregar a página
tarefas.forEach((tarefa) => renderizarTarefa(tarefa));
atualizarContador();

// Permite adicionar tarefa pressionando Enter
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTarefa();
    }
});

function addTarefa() {
    let valorInput = input.value.trim();

    if (valorInput === "") {
        input.classList.add("erro");
        input.placeholder = "⚠️ Digite uma tarefa antes de adicionar!";
        setTimeout(() => {
            input.classList.remove("erro");
            input.placeholder = "Digite uma nova tarefa...";
        }, 2000);
        return;
    }

    // Cria o objeto da tarefa
    const tarefa = {
        id: Date.now(),
        texto: valorInput,
        concluida: false
    };

    tarefas.push(tarefa);
    salvarNoLocalStorage();
    renderizarTarefa(tarefa);
    atualizarContador();

    input.value = "";
    input.focus();
}

function renderizarTarefa(tarefa) {
    // Esconde mensagem de lista vazia
    mensagemVazio.style.display = "none";

    // Cria o elemento da tarefa
    const item = document.createElement("div");
    item.classList.add("item");
    item.setAttribute("data-id", tarefa.id);
    if (tarefa.concluida) item.classList.add("concluida");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("item-checkbox");
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", () => toggleConcluida(tarefa.id, item));

    // Texto
    const texto = document.createElement("span");
    texto.classList.add("item-text");
    texto.textContent = tarefa.texto;

    // Botão deletar
    const btnDeletar = document.createElement("button");
    btnDeletar.classList.add("btn-deletar");
    btnDeletar.textContent = "✕";
    btnDeletar.title = "Remover tarefa";
    btnDeletar.addEventListener("click", () => deletarTarefa(tarefa.id, item));

    item.appendChild(checkbox);
    item.appendChild(texto);
    item.appendChild(btnDeletar);
    lista.appendChild(item);
}

function toggleConcluida(id, itemEl) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        itemEl.classList.toggle("concluida", tarefa.concluida);
        salvarNoLocalStorage();
        atualizarContador();
    }
}

function deletarTarefa(id, itemEl) {
    itemEl.classList.add("removendo");
    setTimeout(() => {
        tarefas = tarefas.filter(t => t.id !== id);
        itemEl.remove();
        salvarNoLocalStorage();
        atualizarContador();

        // Mostra mensagem se lista ficar vazia
        if (tarefas.length === 0) {
            mensagemVazio.style.display = "block";
        }
    }, 300);
}

function atualizarContador() {
    const pendentes = tarefas.filter(t => !t.concluida).length;
    contador.textContent = pendentes;
}

function salvarNoLocalStorage() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}