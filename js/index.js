const projects = [
    { id: "p01",
      title:"Projeto Naruto",
      image:"https://images8.alphacoders.com/954/954962.png",
      description: "Projeto Naruto",
      url:"../projetos/projeto_naruto/html/index.html"
    }
]

function openProject(url){
    const iframe = document.getElementById("project-frame");

    if(!iframe) return;

    iframe.src = url || "";

    iframe.scrollIntoView({behavior:"smooth", block:"start"})
}

function createProjectCard(p){
    const card = document.createElement("article");

    card.className = "image-card";
    card.setAttribute("data-project-id", p.id);
    card.setAttribute("tabidex", "0");

    card.innerHTML = `
        <h2>${p.title}</h2>
        <img src="${p.image}" alt="${p.title}">
        <h3>${p.description}</h3>
    `;

    card.addEventListener("click", () => openProject(p.url));

    return card;
}

function renderProject(list){
    const grid = document.getElementById("cards");
    if(!grid) return;

    grid.innerHTML="";

    for(let i = 0; i < list.length; i++){
        grid.appendChild(createProjectCard(list[i]));
    }
}

document.addEventListener("DOMContentLoaded", () =>{
    renderProject(projects);
})

document.getElementById("close-btn").addEventListener("click", () =>{
    window.location.href="#project";
})