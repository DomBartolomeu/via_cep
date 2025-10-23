function CapturarDado(event){
    event.preventDefault()
    let inputcep = document.getElementById("cep").value
    buscarAPI(inputcep)
}


async function buscarAPI(inputcep){
    let dados = await fetch(`https://viacep.com.br/ws/${inputcep}/json/`).then(response => response.json())
    console.log(dados)
    dadosTela(dados)
}

function dadosTela(dados) {
    document.getElementById("estado").value = dados.uf
    document.getElementById("cidade").value = dados.localidade
    document.getElementById("bairro").value = dados.bairro
    document.getElementById("endereco").value = dados.logradouro
}