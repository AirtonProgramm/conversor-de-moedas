const botao = document.getElementById("converter")

botao.addEventListener("click", async () => {
    const valor = parseFloat(document.getElementById("valor").value)
    const moedaOrigem = document.getElementById("moedaOrigem").value
    const moedaConvertida = document.getElementById("moedaConvertida").value

    if (!valor) {
        alert("Digite um valor válido!")
        return
    }

    if (moedaOrigem === moedaConvertida) {
        alert("Escolha moedas diferentes!")
        return
    }

    const API_KEY = "bbef59a105e52b3ea7fe5049"

    const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${moedaOrigem}`

    try {
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error("Erro na requisição")
        }

        const dados = await response.json()

        const taxa = dados.conversion_rates[moedaConvertida]

        if (!taxa) {
            alert("Moeda inválida!")
            return
        }

        const resultado = valor * taxa

        document.getElementById("resultado").innerText =
            `${valor} ${moedaOrigem} = ${resultado.toFixed(2)} ${moedaConvertida}`

        document.getElementById("resultadoValor").value =
            resultado.toFixed(2)

    } catch (erro) {
        console.log("Erro:", erro)
        alert("Erro ao converter moeda 😢")
    }
})