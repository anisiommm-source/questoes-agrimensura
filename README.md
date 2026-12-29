# Questões de agrimensura

App com 285 questões de concurso de agrimensura e topografia, com gabarito comentado, revisão das erradas e simulado. Funciona sem internet depois de instalado.

**Abrir:** https://anisiommm-source.github.io/questoes-agrimensura/

## Instalar no Android

1. Abra o endereço no Chrome.
2. Toque em **Instalar no celular**. Se o botão não aparecer, toque em ⋮ e em **Adicionar à tela inicial**.

O progresso fica guardado só no aparelho. No fim da tela inicial há botões para salvar e restaurar uma cópia.

## Arquivos

- `index.html`: o app inteiro.
- `questoes.json`: uma questão por linha. `n` é o número, `p` a prova, `a` o assunto, `q` o enunciado, `o` as alternativas, `r` a posição da resposta certa (a primeira é 0) e `e` a explicação. Sem `o`, a questão é de certo (0) ou errado (1).
- `sw.js`: guarda os arquivos no aparelho. A cada mudança em qualquer arquivo, aumente o número em `VERSAO`, senão quem já instalou continua na versão antiga.

## Origem

Os enunciados foram reescritos a partir de provas reais, com números novos nas contas, e 28 questões são inéditas. Material de estudo, sem vínculo com as bancas. A fonte Barlow usa a licença SIL Open Font (`fontes/OFL.txt`).
