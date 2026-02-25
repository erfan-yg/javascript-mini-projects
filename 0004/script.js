const form = document.getElementById("form")
const username = document.getElementById("username")
const password = document.getElementById("password")
const confirm_password= document.getElementById("password-confirmation")
const check = document.getElementById("terms")
let errors = false
form.addEventListener("submit" , e => {
    let usernameValue = username.value
    errors =false
    clearErrors()
    if (usernameValue.length <6) showErrors("Username must have at least 6 chars")
    if (password.value.length < 10) showErrors("password is too short(10 chars minimum)")
    if (password.value !== confirm_password.value)showErrors("Password and Password confirmation don't match")
    if (check.checked !=true) showErrors("Check the terms, retard!")
    if (errors) e.preventDefault()
})

function clearErrors() {
    let errorList = document.querySelector(".errors-list")
    let errorElement = document.querySelector(".errors")
    errorElement.classList.remove("show")
    while(errorList.firstChild){
        errorList.removeChild(errorList.firstChild)
    }

  }
 
  function showErrors(errorMessages) {
    errors =true
    let errorElement = document.querySelector(".errors")
    errorElement.classList.add("show")
    let errorsList = document.querySelector(".errors-list")
    let li = document.createElement("li")
    li.innerText = errorMessages
    errorsList.appendChild(li)
  }