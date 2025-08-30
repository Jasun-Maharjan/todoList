const task = document.getElementById("inputBox");
const list = document.getElementById("list-contents");

function add(){
    if(task.value === ''){
        alert("You must have a task.");
    }else{
        let element = document.createElement("li");
        element.innerHTML = task.value;
        list.appendChild(element);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        element.appendChild(span);
    }
    task.value = '';
}

list.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
    }
    if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
})