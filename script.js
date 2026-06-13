let botaoLogar = window.document.getElementById('entrar-botao')

let forgotPassword = document.querySelector('#forgot-password')

let createAcc = document.querySelector('#create_acc')

let formLogar = document.querySelector('#form-logar')


forgotPassword.addEventListener('click', () => {
    alert('Você recebeu um e-mail. Clique no link enviado.')
})

createAcc.addEventListener('click', () => {
    alert('Clique no link enviado por e-mail.')
})




botaoLogar.addEventListener('click', () => {
    let mailInput = document.querySelector('#mailinput').value
    let password = document.querySelector('#pswdinput').value


    if (mailInput == 'admin@ios.com' && password == '123456') {
        alert('Login ok')
    } else {
        alert('Incorreto!')
    }
})