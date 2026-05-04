document.getElementById('btnCadastrar').addEventListener('click', () =>{
    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const senha = document.getElementById('senha').value

    if(!nome || !email || !senha){
        alert("preencha todos os campos!")
        return
    }
    const usuario ={
        nome: nome,
        email: email,
        senha: senha
    }
    const usuarioString = JSON.stringify(usario)
})