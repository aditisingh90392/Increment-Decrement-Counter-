let incre=document.getElementById('incre');
let decre=document.getElementById('decre');
let counter=document.getElementById('counter');
let count=0;
incre.addEventListener('click',()=>{
    count++;
    counter.innerHTML=count;
})
decre.addEventListener('click',()=>{
    count--;
    counter.innerHTML=count;
})