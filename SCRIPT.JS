
function playGame(url){
document.getElementById("player").style.display="block";
document.getElementById("frame").src=url;
}

function closeGame(){
document.getElementById("player").style.display="none";
document.getElementById("frame").src="";
}

function searchGames(){
let input=document.getElementById("search").value.toLowerCase();
let cards=document.querySelectorAll(".card");

cards.forEach(card=>{
let name=card.dataset.name;
card.style.display=name.includes(input)?"block":"none";
});
}

function filterGames(cat){
let cards=document.querySelectorAll(".card");

cards.forEach(card=>{
if(cat==="all"){
card.style.display="block";
}else{
card.style.display=card.dataset.category===cat?"block":"none";
}
});
}

function toggleFav(el){
el.classList.toggle("active");
el.innerText=el.classList.contains("active")?"★":"☆";
saveFavs();
}

function saveFavs(){
let favs=[];
document.querySelectorAll(".fav.active").forEach(f=>{
favs.push(f.parentElement.dataset.name);
});
localStorage.setItem("favs",JSON.stringify(favs));
}

function showFavorites(){
let favs=JSON.parse(localStorage.getItem("favs")||"[]");
document.querySelectorAll(".card").forEach(card=>{
card.style.display=favs.includes(card.dataset.name)?"block":"none";
});
}

window.onload=function(){
let favs=JSON.parse(localStorage.getItem("favs")||"[]");
document.querySelectorAll(".card").forEach(card=>{
if(favs.includes(card.dataset.name)){
card.querySelector(".fav").classList.add("active");
card.querySelector(".fav").innerText="★";
}
});
}

