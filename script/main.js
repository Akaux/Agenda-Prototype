const button1 = document.getElementById("button-1");
const button2 = document.getElementById("button-2");
const button3 = document.getElementById("button-3");
const container = document.getElementById("pai");

let cliques = 0;

function salvar() {
  let save = document.getElementById("button-1").value;
  localStorage.setItem("info", save);
}

function addTask() {
  salvar();
  const add = document.createElement("li");
  add.textContent = button1.value;
  add.id = `task${cliques++}`;
  add.className = "taskStyle";
  container.appendChild(add); //Criando Elemento no header
}

function clickTest() {
  prompt("só para testar");
}

function tirarTarefa() {
  salvar();
  const ultimoItem = container.lastElementChild;
  if (ultimoItem) {
    ultimoItem.remove();
  } else {
    alert("A lista está vazia !");
  }
}

button2.addEventListener("click", addTask);
button3.addEventListener("click", tirarTarefa);
