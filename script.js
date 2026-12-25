// Заполните реальные адреса ниже. Пустые ссылки покажут подсказку вместо перехода.
const LINKS = {
  download: "https://github.com/HSF11414/red-people-studios/releases/latest/download/Red-Browser-Setup.exe",
  library: "",
  telegram: "",
  youtube: "",
  vk: "",
  other: ""
};
document.querySelector("#year").textContent = new Date().getFullYear();
const toast = document.querySelector(".toast");
let toastTimer;
function notify(text){toast.textContent=text;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2700)}
const pages=[...document.querySelectorAll("[data-page]")];
const nav=[...document.querySelectorAll("[data-tab]")];
function showPage(name){
  pages.forEach(p=>p.classList.toggle("active",p.dataset.page===name));
  nav.forEach(n=>n.classList.toggle("active",n.dataset.tab===name));
  document.querySelector(".nav").classList.remove("open");
  history.replaceState(null,"","#"+name);
  window.scrollTo({top:0,behavior:"smooth"});
}
nav.forEach(n=>n.addEventListener("click",()=>showPage(n.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
const start=location.hash.slice(1);
if(pages.some(p=>p.dataset.page===start))showPage(start);
const projectTabs=[...document.querySelectorAll("[data-project]")];
const panels=[...document.querySelectorAll("[data-panel]")];
projectTabs.forEach(tab=>tab.addEventListener("click",()=>{
  projectTabs.forEach(t=>t.classList.toggle("active",t===tab));
  panels.forEach(p=>p.classList.toggle("active",p.dataset.panel===tab.dataset.project));
}));
document.querySelectorAll("[data-link]").forEach(a=>{
  const key=a.dataset.link;
  if(LINKS[key]){
    a.href=LINKS[key];
    if(key!=="download")a.target="_blank";
    a.rel="noopener noreferrer";
  }else{
    a.addEventListener("click",e=>{e.preventDefault();notify("Добавьте ссылку в объект LINKS в файле script.js.")});
  }
});
document.querySelector(".menu").addEventListener("click",()=>{
  document.querySelector(".nav").classList.toggle("open");
});