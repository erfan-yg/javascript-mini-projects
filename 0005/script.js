const prefix = "ADVANCED_TODO_LIST"
const todosKey = `${prefix}-todos`
const list = document.querySelector("#list")
const form = document.querySelector("#new-todo-form")
const formInput = document.querySelector("#todo-input")
const template = document.querySelector("#list-item-template")
let todos =loadTodos()


todos.forEach(renderTodo);


form.addEventListener("submit", e =>{
    e.preventDefault()

    if (formInput.value ==="") return
    const todoName= formInput.value
    const newTodo ={
        name: todoName,
        complete: false,
        id: new Date().valueOf().toString()
    }
    todos.push(newTodo)
    renderTodo(newTodo)
    formInput.value =""
})
list.addEventListener("change", e =>{
    if (!e.target.matches("[data-list-item-checkbox]"))return 

    const parent = e.target.closest(".list-item")
    const todoId = parent.dataset.todoId 
    const todo = todos.find(t => t.id ===todoId)
    todo.complete = e.target.checked
    saveTodo()
})
list.addEventListener("click", e=>{
    if(!e.target.matches("[data-button-delete]")) return

    const parent = e.target.closest(".list-item")
    const todoId = parent.dataset.todoId 
    parent.remove()
    
    todos = todos.filter(t => t.id !==todoId)
   
    saveTodo()

})

function renderTodo(newTodo){
    const templateClone= template.content.cloneNode(true)
    const listItem = templateClone.querySelector(".list-item")
    const textElement = templateClone.querySelector("[data-list-item-text]")
    const checker = templateClone.querySelector("[data-list-item-checkbox]")
    textElement.innerText = newTodo.name
    listItem.dataset.todoId = newTodo.id
    if (newTodo.complete ===true){
        checker.checked = true
    }
    list.appendChild(templateClone)
}

function saveTodo(){
    localStorage.setItem(todosKey , JSON.stringify(todos))
}

function loadTodos(){
    const todoString = localStorage.getItem(todosKey)
    return JSON.parse(todoString) || []
}