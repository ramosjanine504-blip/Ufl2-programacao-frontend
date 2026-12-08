### Missão 4: O Relatório

Entreguem as respostas:

1. O papel do JavaScript:
   Que diferença há entre o que o HTML, o CSS e o JavaScript fazem numa página? Deem um exemplo de algo que só o JavaScript consegue fazer.
   Resposta: O HTML define a estrutura e o conteúdo da página (títulos, parágrafos, imagens). O CSS define o aspeto (cores, tamanhos, posição). O JavaScript define o comportamento, ou seja, o que a página faz quando alguém interage com ela. Só o JavaScript consegue, por exemplo, calcular o total de um bilhete quando o utilizador muda o número de passageiros, sem recarregar a página.

2. `let`, `const` e `var`:
   Quando é que usam `let` e quando usam `const`? Porque é que não usamos `var`?
   Resposta: Uso `const` quando o valor não muda ao longo do programa (por exemplo, `origem` e `precoBilhete`) e `let` quando o valor vai ser alterado (por exemplo, `passageiros` e `lugaresLivres`). Não usamos `var` porque tem regras de âmbito confusas e deixa declarar a mesma variável duas vezes, o que causa erros difíceis de encontrar. `let` e `const` evitam esses problemas.

3. Tipos de dados:
   Qual é a diferença entre `3500` e `"3500"`? E entre `undefined` e `null`?
   Resposta: `3500` é um número (`number`), com o qual se pode fazer matemática. `"3500"` é texto (`string`), por causa das aspas: parece igual, mas o `+` junta em vez de somar. `undefined` é o valor que o JavaScript dá a uma variável que ainda não recebeu nada (como o `numeroLugar`). `null` é um "vazio" que o programador escolhe de propósito (como as `observacoes`).

4. A armadilha do `+`:
   Porque é que `"10" + 5` dá `"105"`, mas `"10" * 5` dá `50`? Como se corrige a soma?
   Resposta: Quando um dos lados do `+` é texto, o JavaScript junta os dois (concatena), por isso `"10" + 5` dá `"105"`. O `*` só funciona com números, por isso o JavaScript converte `"10"` em número e dá `50`. A soma corrige-se convertendo o texto antes: `Number("10") + 5` dá `15`.

5. Ler erros:
   No detetive de erros, qual foi o erro mais difícil de encontrar e porquê?
   Resposta: O mais difícil foi o erro do `"3"` (texto em vez de número), porque a Console não mostrou nenhuma mensagem vermelha. O programa correu, mas o resultado era `1503` em vez de `450`, e só percebi que estava errado ao olhar para o resultado e perguntar se fazia sentido. Os erros com mensagem (como `ReferenceError`) foram mais fáceis, porque a Console diz o tipo de erro e a linha.

---