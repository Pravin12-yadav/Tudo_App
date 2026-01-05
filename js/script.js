let task =document.getElementById("task");
let addItem=document.getElementById("addItem");
let clear=document.getElementById("del");
clear.style.display="none";
function addTask(){
    // alert(task.value);
    if(task.value==""){
        alert("task can not be empty");
        return;
    }
    let li=document.createElement("li");
    li.innerHTML=`${task.value} <button>Delete</button>`;
    clear.style.display="block";
    addItem.appendChild(li);
    // console.log(li);
    li.querySelector("button").addEventListener("click",()=>{
        li.remove();
          if (addItem.children.length === 0) {
          clear.style.display = "none";
        }
    })
    task.value="";
}

function allDelete(){
    addItem.innerHTML="";
     clear.style.display="none";
}