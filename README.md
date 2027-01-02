# Questões de agrimensura

App com 380 questões de concurso de agrimensura e topografia, com explicação passo a passo, desenhos, revisão das erradas e simulado. Funciona sem internet depois de instalado.

**Abrir:** https://anisiommm-source.github.io/questoes-agrimensura/

## Instalar no Android

1. Abra o endereço no Chrome.
2. Toque em **Instalar no celular**. Se o botão não aparecer, toque em ⋮ e em **Adicionar à tela inicial**.

O progresso fica guardado só no aparelho. No fim da tela inicial há botões para salvar e restaurar uma cópia.

## Arquivos

- `index.html`: o app inteiro.
- `questoes.json`: uma questão por linha. `n` é o número, `p` a prova, `a` o assunto, `q` o enunciado, `o` as alternativas, `r` a posição da resposta certa (a primeira é 0), `e` o resumo `x` a explicação completa e `d` o nível (1 a 3) das questões acima da prova. Sem `o`, a questão é de certo (0) ou errado (1).
  - Em `x`, cada linha começa com uma marca: `= ` título do passo, `» ` conta, `! ` resultado, `• ` item, `| ` linha de tabela, `@` desenho, `a) ` motivo de a letra a estar errada, `K ` frase corrigida e `D ` o que guardar.
- `sw.js`: guarda os arquivos no aparelho. A cada mudança em qualquer arquivo, aumente o número em `VERSAO`, senão quem já instalou continua na versão antiga.

## Origem

Os enunciados foram reescritos a partir de provas reais, com números novos nas contas, e 103 questões são inéditas: 28 de treino e 75 acima do nível da prova. Material de estudo, sem vínculo com as bancas. A fonte Barlow usa a licença SIL Open Font (`fontes/OFL.txt`).
