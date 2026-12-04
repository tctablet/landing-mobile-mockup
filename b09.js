'use strict';
// Isolated visual preview: no API, persistence, availability or booking.
const scope=document.querySelector('#ablauf');
const range=scope.querySelector('input[type=range]');
const people=scope.querySelector('input[type=number]');
function setPeople(value){const n=Math.max(1,Math.min(120,Math.round(Number(value)||1)));range.value=String(n);people.value=String(n);}
range.addEventListener('input',()=>setPeople(range.value));
people.addEventListener('change',()=>setPeople(people.value));
scope.querySelector('[aria-label="Eine Person weniger"]').addEventListener('click',()=>setPeople(Number(people.value)-1));
scope.querySelector('[aria-label="Eine Person mehr"]').addEventListener('click',()=>setPeople(Number(people.value)+1));
const presetButtons=[...scope.querySelectorAll('[aria-label="Spielschwerpunkt"] button')];
const examples=scope.querySelector('[id$="-examples"]');
const cards=[...examples.children];
// The preview uses only the three examples present in the frozen original.
const sampleSets=[[0,1,2],[2],[0,2],[1]];
presetButtons.forEach((button,index)=>button.addEventListener('click',()=>{
 presetButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 cards.forEach((card,n)=>{card.hidden=!sampleSets[index].includes(n)});
 examples.classList.toggle('single-example',sampleSets[index].length===1);
 examples.setAttribute('aria-label','Beispielspiele: '+button.textContent.trim());
}));
