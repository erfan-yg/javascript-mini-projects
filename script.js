const btn = document.querySelector("#open-modal-btn")
const overlay = document.querySelector("#overlay")
const modal = document.querySelector("#modal")
const modal_btn = document.querySelector("#close-modal-btn")

btn.addEventListener("click" , e => {
    e.preventDefault()
    overlay.classList = "open"
    modal.classList = "open"
    modal_btn.addEventListener("click", e => {
        modal.classList = ""
        overlay.classList= ""
    })
    overlay.addEventListener("click" , e =>{
        modal.classList = ""
        overlay.classList = ""
    }) 
})