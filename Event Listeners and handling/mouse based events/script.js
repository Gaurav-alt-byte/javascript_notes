let box = document.getElementById("box")
let heading = document.querySelector("#status");
console.dir(box);
box.addEventListener('mouseenter', ()=>
{
    box.style.backgroundColor = "orange";
    box.textContent = "inner";
});
box.addEventListener('mouseleave' ,() =>{
    box.style.backgroundColor= "gray";
    box.textContent = "hover me";
});
box.addEventListener("mousedown" ,()=> {
    box.style.transform="scale(0.9)"
    box.style.backgroundColor = "red";
    box.textContent="Don't let go";
});
box.addEventListener("mouseup" ,()=> {
    box.style.transform = "scale(1.1)";
    box.style.backgroundColor ="orange";
    box.textContent = "inner";
});