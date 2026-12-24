lucide.createIcons();

const menu = document.getElementById("btn-menu"); //botão menu
const fecharMenu = document.getElementById("btn-close"); //fechar botão menu
const exibirMenu = document.getElementById("show-nav"); // mostrar nav

function controlarEstados () {
  
  menu.addEventListener("click", () => {
    
    if (window.matchMedia("min-width: 320px")) {
  
      // Botão clicado, remove classe ativado
      menu.classList.remove("ativado")

      //Botão clicado, esconde ele
      menu.classList.toggle("desativado");
        
      //Menu fechado, exibe ele
      exibirMenu.classList.toggle("ativado");

      //Menu aberto, remove classe desativado
      exibirMenu.classList.remove("desativado")
      
    } else {
      //Botão fica aberto por padrão; esconde em breakpoints maiores
      menu.classList.toggle("desativado");
      exibirMenu.classList.toggle("ativado")
    }
  });
  
  fecharMenu.addEventListener("click", () => {
    if (window.matchMedia("min-width: 320px")) {
      
    //Menu aberto, remove classe ativado
    exibirMenu.classList.remove("ativado");

    //Botão clicado, remove classe desativado
    menu.classList.remove("desativado")

    //Botão clicado, exibe ele
    menu.classList.toggle("ativado");

    //Menu aberto, esconde ele
    exibirMenu.classList.toggle("desativado");
      
    } else {
      //Fecha botão, abre menu navegação em breakpoints maiores
      menu.classList.toggle("desativado");
    }
  });
}

controlarEstados();
