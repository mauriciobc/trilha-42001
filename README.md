# Trilha 42001

App web de estudo da **ISO/IEC 42001** (sistema de gestão de IA) em lições curtas, no celular ou no computador.

- 8 unidades e 23 lições de cerca de 3 minutos, das cláusulas 4 a 10 aos anexos A a D, glossário e normas relacionadas.
- 6 tipos de exercício: múltipla escolha, verdadeiro ou falso, completar a frase, pôr em ordem, associar pares e separar em grupos.
- Resposta na hora, com uma explicação curta. O que você erra volta no fim da lição e fica guardado em "Revisar erros".
- Sem cadastro e sem servidor: o progresso fica no `localStorage` do navegador. Funciona offline depois da primeira visita.

## Pensado para TDAH

- **Lições curtas e previsíveis**: um conceito, depois 5 a 7 exercícios, um por tela.
- **Meta diária mínima** (1 lição) e uma tela de fim que oferece um ponto de parada claro.
- **Sugestão de pausa** depois de 3 lições seguidas, para evitar estudar no piloto automático.
- **Sequência com folga**: perder um dia não zera a contagem.
- **Retomar de onde parou** se você sair no meio da lição.
- **Erro sem punição**: sem vidas, sem cronômetro; o item volta e vai para a revisão.
- **Sprint de 2 minutos** para dias de pouca energia.
- Trilha com só a unidade atual aberta, para reduzir ruído visual.
- Fonte Atkinson Hyperlegible, alvos de toque grandes, atalhos de teclado (1 a 9, Enter, Esc), opção de letra maior, sem som, sem vibração ou sem animação.

## Sobre o conteúdo

O texto da norma é pago e protegido por direitos autorais. Todo o conteúdo aqui é **paráfrase** para estudo e não reproduz a redação oficial. Para a redação exata de um requisito, consulte a norma (ABNT NBR ISO/IEC 42001:2024 no Brasil).

O conteúdo fica em `js/content.js` e é fácil de editar: na múltipla escolha e na lacuna, a primeira opção é a correta (o app embaralha).

## Rodar localmente

Qualquer servidor estático serve, por exemplo:

```sh
npx serve .
```
