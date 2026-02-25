const form = document.querySelector("#quiz-form")
const inputs = document.querySelectorAll("input.answer")
const alert = document.querySelector("#alert")
const questions = document.querySelectorAll(".question-item")

form.addEventListener("submit" , e =>{
    e.preventDefault()
    questions.forEach(e =>{
        e.classList.add("incorrect")
    })
    let checkedlist = [...inputs].filter(n => n.checked)
    checkedlist.forEach(element => {
        if (element.value ==="true"){
            const question =element.closest(".question-item")
            question.classList.add("correct")
            question.classList.remove("incorrect")
        }
    })
    if (checkedlist.length === questions.length) {
        alert.classList.add("active")
        setTimeout(() => {
            alert.classList.remove("active")
        }, 2000);
    }
})
