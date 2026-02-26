const form = document.getElementById("form")
const username = document.getElementById("username")
const password = document.getElementById("password")
const confirm_password= document.getElementById("password-confirmation")
const check = document.getElementById("terms")
let errorsList = document.querySelector(".errors-list")
let errorElement = document.querySelector(".errors")
let errors = []
form.addEventListener("submit" , e => {
    let usernameValue = username.value
    clearErrors()
    if (usernameValue.length <6) errors.push("Username must have at least 6 chars")
    if (password.value.length < 10) errors.push("password is too short(10 chars minimum)")
    if (password.value !== confirm_password.value)errors.push("Password and Password confirmation don't match")
    if (!check.checked) errors.push("Check the terms, retard!")
    if (errors != ""){ 
      e.preventDefault()
      showErrors(errors)
    }

})

function clearErrors() {

    errorElement.classList.remove("show")
    while(errorsList.firstChild){
        errorsList.removeChild(errorsList.firstChild)
    }

  }
 
  function showErrors(errorMessages) {

    errorMessages.forEach(element => {
    let li = document.createElement("li")
    li.innerText = element
    errorsList.appendChild(li)
    });
   errorElement.classList.add("show")
    
  }