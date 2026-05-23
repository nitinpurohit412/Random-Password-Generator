let password = document.getElementById("password")
let generateBtn = document.getElementById("generate-btn")
let copybtn = document.getElementById("copyBtn")


let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ@0123456789"



generateBtn.addEventListener("click", function () {
    let generatepassword = "";

    for (let i = 0; i < 12; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length)
        let randomChar = characters[randomIndex]
        generatepassword += randomChar
    }
    password.value = generatepassword

    console.log(generatepassword)
})

copybtn.addEventListener("click", function(){
    navigator.clipboard.writeText(password.value);
})