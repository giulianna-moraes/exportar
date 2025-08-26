
//declara constantes pelo id
const contador = document.getElementById('contador');
const anotacao = document.getElementById('anotacao');
const rascunho = document.getElementById('rascunho');
const limparAnotacao = document.getElementById('limpar-anotacao');
const limparRascunho = document.getElementById('limpar-rascunho');
const exportar = document.getElementById('exportar');

// carregar objetos
anotacao.addEventListener("input", () => {localStorage.setItem(anotacao.id, anotacao.value);});
anotacao.value = localStorage.getItem(anotacao.id) || "";

rascunho.addEventListener("input", () => {localStorage.setItem(rascunho.id, rascunho.value);});
rascunho.value = localStorage.getItem(rascunho.id) || "";

//apagar objetos
limparAnotacao.addEventListener("click", () => {localStorage.removeItem(anotacao.id, anotacao.value);});
limparAnotacao.value = localStorage.getItem(anotacao.id) || "";
limparAnotacao.addEventListener('click', () => {
    anotacao.value = '';
    contador.textContent = '0 caracteres';
});

limparRascunho.addEventListener("click", () => {localStorage.removeItem(rascunho.id, rascunho.value);});
limparRascunho.value = localStorage.getItem(rascunho.id) || "";
limparRascunho.addEventListener('click', () => {
    rascunho.value = '';
});

//mostra quantidade de caracteres
anotacao.addEventListener('input', () => {
        contador.textContent = `${anotacao.value.length} caracteres`;
});

//exporta documento
exportar.addEventListener("click", () => {
    if (!anotacao.value.trim()) {
      alert("Não há conteúdo para exportar!");
      return;
    }
    const blob = new Blob([anotacao.value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
  
    const a = document.createElement("a");
    a.href = url;
    a.download = "anotacao.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  
    URL.revokeObjectURL(url);
  });