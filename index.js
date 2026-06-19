import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

async function rodarRelatorio() {
    const rl = readline.createInterface({ input, output });

    const meses = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    let vendas = [];

    console.log("=== REGISTRO DE VENDAS ANUAIS ===\n");

    for (let i = 0; i < meses.length; i++) {
        let valorValido = false;

        while (!valorValido) {
            try {
                let entrada = await rl.question(`Digite o valor de ${meses[i]}: R$ `);
                
                // Substitui vírgula por ponto caso o usuário digite padrão PT-BR (ex: 1500,50)
                let valorLimpo = entrada.replace(',', '.');
                let valor = parseFloat(valorLimpo);

                if (!isNaN(valor) && valor >= 0) {
                    vendas.push(valor);
                    valorValido = true;
                } else {
                    console.log("❌ Digite um número válido maior ou igual a 0.");
                }
            } catch (err) {
                console.log("❌ Ocorreu um erro na leitura. Tente novamente.");
            }
        }
    }

    rl.close();

    // Cálculos
    let totalAno = vendas.reduce((acc, curr) => acc + curr, 0);
    let mediaMensal = totalAno / vendas.length;

    let maiorVenda = Math.max(...vendas);
    let mesMaior = meses[vendas.indexOf(maiorVenda)];

    let menorVenda = Math.min(...vendas);
    let mesMenor = meses[vendas.indexOf(menorVenda)];

    // Exibição dos Resultados
    console.log("\n=========================================");
    console.log("          RELATÓRIO DE VENDAS            ");
    console.log("=========================================");
    console.log(`● Total vendido no ano: R$ ${totalAno.toFixed(2)}`);
    console.log(`● Média mensal:         R$ ${mediaMensal.toFixed(2)}`);
    console.log(`● Mês com maior venda:  ${mesMaior} (R$ ${maiorVenda.toFixed(2)})`);
    console.log(`● Mês com menor venda:  ${mesMenor} (R$ ${menorVenda.toFixed(2)})`);
    console.log("=========================================");
}

rodarRelatorio();