

const input = document.getElementById("text-input")
const button = document.getElementById("add-button")
const display = document.getElementById("display")
let items = [];
 function displays(e){
    e.preventDefault();
  let item = input.value;
  console.log(item);
  items.push(item);
  if(input.value==="") return;
  console.log(items)
  const checkbox = document.createElement('input')
  const deletebttn = document.createElement('button')
  deletebttn.id= "db"
  deletebttn.innerText ="Delete"
  checkbox.type = "checkbox"
  checkbox.id = "check"
   
  let li = document.createElement("li")
  li.textContent = item;
  li.appendChild(checkbox)
  li.appendChild(deletebttn)
  display.appendChild(li);
  checkbox.addEventListener('change',function(){
    if(checkbox.checked){
        li.style.textDecoration = "line-through"
    }
    else{
        li.style.textDecoration = "none"
    }
})
  deletebttn.addEventListener("click",function(){
    li.remove();
  })
  
  input.value = "";
 
  
  

 }
button.addEventListener('click',displays)
