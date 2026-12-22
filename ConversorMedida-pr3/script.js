function converter() {
    let qtd = document.querySelector('input.entradas')
    let selects = document.querySelectorAll('select.entradas')


    //qtd.value.length verifica se a nodeList está vazia, uma vez que se o usuário submeter a resposta com espaço em branco "", a lista fica vazia. Por outro lado, selects[n] é a resposta do usuário, e selects[n][n'] representa os options do select, portanto, verifica-se se o option é o valor padrão "Escolha uma unidade de medida."
    console.log(selects[0].value)
    if (qtd.value.length === 0 || selects[0].value == selects[0][0].value || selects[1].value == selects[1][0].value) {
        alert('Algum valor de campo não foi determinado.')
    } else if (qtd.value <= 0) {
        alert('Digite uma quantidade maior que 0.')
    } else {

        let resp = document.getElementById("saida");

        function resultadoConversao(de, para) {

            if (de === para) {
                return qtd.value;
            }

            const multiSubMulti = {
                "Metros (m)Quilômetros (km)": -3,
                "Quilômetros (km)Metros (m)": 3,
                "Metros (m)Centímetros (cm)": -2,
                "Centímetros (cm)Metros (m)": 2,
                "Metros (m)Milímetros (mm)": 3,
                "Milímetros (mm)Metros (m)": -3,
                "Metros (m)Decímetros (dm)": 1,
                "Decímetros (dm)Metros (m)": -1,

                "Quilômetros (km)Centímetros (cm)": 5,
                "Centímetros (cm)Quilômetros (km)": -5,
                "Quilômetros (km)Milímetros (mm)": 6,
                "Milímetros (mm)Quilômetros (km)": -6,
                "Quilômetros (km)Decímetros (dm)": 4,
                "Decímetros (dm)Quilômetros (km)": -4,

                "Centímetros (cm)Milímetros (mm)": 1,
                "Milímetros (mm)Centímetros (cm)": -1,
                "Centímetros (cm)Decímetros (dm)": -1,
                "Decímetros (dm)Centímetros (cm)": 1,

                "Milímetros (mm)Decímetros (dm)": -2,
                "Decímetros (dm)Milímetros (mm)": 2
            }

            let escolha = de + para;

            return qtd.value * 10**multiSubMulti[escolha];
        }

        resp.textContent = resultadoConversao(selects[0].value, selects[1].value);
    }
}

// ||