//select dom element
const input=document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

const saved = localStorage.getItem('todos');
const todos= saved? JSON.parse(saved) : [];

function savetodos(){
    localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoNode(todo,index){
    const li =document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", ()=>{
        todo.completed = checkbox.checked;
          textSpan.style.textDecoration = todo.completed?'line-through': "";
        savetodos();
    })
    //text of to do
    const textSpan=document.createElement("span");
    textSpan.textContent=todo.text;
    textSpan.style.margin ='0 8px';
    if(todo.completed){
        textSpan.style.textDecoration ='line-through';
    }
        textSpan.addEventListener("dblclick", ()=>{
            const newText =prompt("Edit todo", todo.text);
            if(newText !==null){
                todo.text=newText.trim()
                textSpan.textContent =todo.text;
                savetodos();
            }
        })
        //delete todo btn
        const delbtn=document.createElement('button');
        delbtn.textContent ="Delete";
        delbtn.addEventListener('click', ()=>{
            todos.splice(index,1);
            render();
            savetodos();
        })

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(delbtn);
        return li
   
}

function render(){
    list.innerHTML ='';
    //recreate each item
    todos.forEach((todo,index) => {
        const node = createTodoNode(todo ,index);
        console.log(node)
        list.appendChild(node)
    });
}

function addtodo(){
    const text = input.value.trim();
    if(!text){
        return
    }
    //push a new todo obj
    todos.push({text , completed: false});
    input.value ='';
    render()
    savetodos()
}
console.log(addBtn);
addBtn.addEventListener("click", addtodo);
render();
