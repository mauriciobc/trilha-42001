/*
 * Conteúdo da Trilha 42001.
 * Tudo aqui é paráfrase do "Guia de estudo da ISO/IEC 42001".
 * O texto da norma é pago e protegido: nada aqui copia a redação oficial.
 *
 * Convenções:
 *  - mc / fill: a PRIMEIRA opção é a correta (o app embaralha na tela).
 *  - tf: resposta booleana.
 *  - match: pares [esquerda, direita].
 *  - order: itens na ordem correta (o app embaralha).
 *  - sort: dois grupos e itens [texto, índiceDoGrupo].
 */
(function () {
  const card = (title, body) => ({ type: "card", title, body });
  const mc = (q, options, why) => ({ type: "mc", q, options, why });
  const tf = (q, answer, why) => ({ type: "tf", q, answer, why });
  const fill = (text, options, why) => ({ type: "fill", text, options, why });
  const match = (q, pairs, why) => ({ type: "match", q, pairs, why });
  const order = (q, items, why) => ({ type: "order", q, items, why });
  const sort = (q, groups, items, why) => ({ type: "sort", q, groups, items, why });

  window.COURSE = {
    title: "Trilha 42001",
    units: [
      {
        id: "u1",
        title: "Fundamentos",
        hint: "O que é a norma e como ela se organiza",
        color: "indigo",
        lessons: [
          {
            id: "u1l1",
            title: "O que é a 42001",
            items: [
              card(
                "Um sistema de gestão para IA",
                "A ISO/IEC 42001 diz o que uma organização precisa ter para **governar a IA**: políticas, papéis e processos para desenvolver, fornecer ou usar IA de forma responsável.\n\nO nome disso é **sistema de gestão de IA (SGIA)**, ou AIMS em inglês."
              ),
              mc(
                "A ISO/IEC 42001 trata principalmente de…",
                [
                  "Gestão: como a organização decide, controla e melhora o uso de IA",
                  "Especificações técnicas para projetar e treinar modelos de IA",
                  "Um checklist de testes para aprovar um sistema de IA específico",
                  "Regras de programação para escrever algoritmos de IA mais seguros",
                ],
                "Ela é uma norma de gestão. Não fala de arquitetura de modelos nem é um checklist de um sistema só."
              ),
              tf(
                "Só empresas que desenvolvem modelos de IA podem usar a 42001.",
                false,
                "Vale para qualquer organização, de qualquer porte ou setor, que desenvolve, fornece **ou usa** IA."
              ),
              mc(
                "Qual é a sigla em inglês do sistema de gestão de IA?",
                ["AIMS", "ISMS", "QMS", "AIRA"],
                "AIMS vem de AI management system. ISMS é o da segurança da informação (27001) e QMS o da qualidade (9001)."
              ),
              fill(
                "A primeira edição da ISO/IEC 42001 saiu em ___ de 2023.",
                ["dezembro", "março", "junho", "outubro"],
                "Dezembro de 2023, com 51 páginas."
              ),
              tf(
                "No Brasil, a versão em português é a ABNT NBR ISO/IEC 42001:2024.",
                true,
                "Isso mesmo: a norma brasileira é a ABNT NBR ISO/IEC 42001:2024."
              ),
              tf(
                "Sistemas de IA que continuam aprendendo durante o uso pedem atenção especial, porque o comportamento deles muda com o tempo.",
                true,
                "A introdução da norma cita isso, junto com decisões automáticas pouco transparentes, como motivo para uma gestão própria de IA."
              ),
            ],
          },
          {
            id: "u1l2",
            title: "Como funciona a certificação",
            items: [
              card(
                "Quem certifica, e quando",
                "Um **organismo de certificação acreditado** audita em duas etapas: primeiro documentação e prontidão, depois a implementação na prática.\n\nDepois vêm **auditorias de manutenção anuais** e **recertificação a cada três anos**. A ISO em si não certifica ninguém."
              ),
              tf(
                "A ISO certifica organizações diretamente.",
                false,
                "Quem certifica é um organismo de certificação acreditado. A ISO só publica a norma."
              ),
              order(
                "Coloque a jornada de certificação em ordem.",
                [
                  "Etapa 1: documentação e prontidão",
                  "Etapa 2: implementação na prática",
                  "Auditorias de manutenção anuais",
                  "Recertificação",
                ],
                "Duas etapas de auditoria, manutenção todo ano e recertificação ao fim de três anos."
              ),
              mc(
                "De quanto em quanto tempo acontece a recertificação?",
                ["A cada 3 anos", "Todo ano", "A cada 2 anos", "A cada 5 anos"],
                "Todo ano há auditoria de manutenção. A recertificação completa é a cada três anos."
              ),
              mc(
                "O que a etapa 1 da auditoria de certificação olha?",
                [
                  "A documentação e a prontidão",
                  "A implementação funcionando na prática",
                  "Os resultados financeiros",
                  "O código-fonte dos modelos",
                ],
                "A etapa 1 confere se o sistema está documentado e pronto. A etapa 2 vê se ele funciona na prática."
              ),
              mc(
                "Qual norma traz os requisitos para quem audita e certifica a 42001?",
                ["ISO/IEC 42006", "ISO/IEC 42005", "ISO/IEC 22989", "ISO/IEC 23894"],
                "A 42006 é para os organismos de certificação. A 42005 é sobre avaliação de impacto."
              ),
            ],
          },
          {
            id: "u1l3",
            title: "Estrutura e ciclo PDCA",
            items: [
              card(
                "A mesma planta da 27001",
                "A norma segue a **Estrutura Harmonizada** (o antigo Anexo SL), a mesma da ISO 9001 e da ISO/IEC 27001.\n\nAs cláusulas 1 a 3 são introdutórias. Os **requisitos auditáveis estão nas cláusulas 4 a 10**, no ciclo PDCA: planejar, fazer, checar, agir."
              ),
              mc(
                "Em quais cláusulas estão os requisitos auditáveis?",
                ["4 a 10", "1 a 3", "1 a 10", "Só no Anexo A"],
                "1 a 3 são escopo, referências e termos. O que se audita está de 4 a 10 (e nos controles escolhidos do Anexo A)."
              ),
              order(
                "Coloque o ciclo PDCA em ordem.",
                ["Planejar", "Fazer", "Checar", "Agir"],
                "Plan, Do, Check, Act: planejar, fazer, checar e agir."
              ),
              match(
                "Ligue cada cláusula à fase do ciclo.",
                [
                  ["6 Planejamento", "Planejar"],
                  ["8 Operação", "Fazer"],
                  ["9 Avaliação de desempenho", "Checar"],
                  ["10 Melhoria", "Agir"],
                ],
                "4, 5 e 6 planejam; 7 e 8 fazem; 9 checa; 10 age."
              ),
              mc(
                "Qual cláusula fica na fase “Fazer” junto com a 8?",
                ["7 Apoio", "5 Liderança", "9 Avaliação de desempenho", "10 Melhoria"],
                "Apoio (7) e Operação (8) formam o “Fazer”."
              ),
              tf(
                "A ordem em que os requisitos aparecem na norma é a ordem em que devem ser implantados.",
                false,
                "A própria norma avisa: a ordem não indica importância nem sequência de implantação."
              ),
              tf(
                "Na Estrutura Harmonizada, as normas de gestão compartilham números e títulos de cláusulas, parte do texto e termos básicos.",
                true,
                "É isso que facilita juntar a 42001 com a 9001 ou a 27001."
              ),
              order(
                "Ordene as cláusulas de requisitos.",
                ["Contexto", "Liderança", "Planejamento", "Apoio", "Operação", "Avaliação de desempenho", "Melhoria"],
                "4 Contexto, 5 Liderança, 6 Planejamento, 7 Apoio, 8 Operação, 9 Avaliação de desempenho, 10 Melhoria."
              ),
            ],
          },
          {
            id: "u1l4",
            title: "Os quatro anexos",
            items: [
              card(
                "A, B, C e D",
                "**A** traz os controles (normativo). **B** orienta a implementação deles (normativo).\n\n**C** lista objetivos e fontes de risco (informativo). **D** fala de setores e de integração com outras normas (informativo)."
              ),
              match(
                "Ligue cada anexo ao que ele traz.",
                [
                  ["Anexo A", "Controles de referência"],
                  ["Anexo B", "Como implementar os controles"],
                  ["Anexo C", "Objetivos e fontes de risco"],
                  ["Anexo D", "Setores e integração com outras normas"],
                ],
                "A diz o que controlar; B, C e D ajudam a decidir como e por quê."
              ),
              mc(
                "Quais anexos são normativos?",
                ["A e B", "C e D", "A e C", "Todos os quatro"],
                "A e B são normativos. C e D são informativos."
              ),
              tf(
                "Todo o Anexo C é informativo.",
                true,
                "Sim. Ele ajuda a não esquecer nada, mas não cria requisito."
              ),
              mc(
                "Para quem já conhece a 27001, onde está o que é próprio da IA?",
                [
                  "Em 6.1.2 a 6.1.4, em 8.2 a 8.4 e no Anexo A",
                  "Em 4.1 a 4.4, em 7.1 a 7.5 e na cláusula 10",
                  "Em 5.1 a 5.3, em 9.1 a 9.3 e na cláusula 10",
                  "Em 7.1 a 7.5 e em 10.1 e 10.2",
                ],
                "A novidade está nos riscos e impactos de IA (6.1.2 a 6.1.4 e 8.2 a 8.4) e nos controles do Anexo A, sobretudo a avaliação de impacto."
              ),
            ],
          },
        ],
      },
      {
        id: "u2",
        title: "Contexto e liderança",
        hint: "Cláusulas 4 e 5",
        color: "teal",
        lessons: [
          {
            id: "u2l1",
            title: "Cláusula 4: contexto",
            items: [
              card(
                "Entender onde está antes de gerir",
                "**4.1** levanta fatores internos e externos e o **papel** da organização (desenvolve, fornece ou usa).\n**4.2** identifica as **partes interessadas** e o que elas esperam.\n**4.3** define o **escopo** por escrito.\n**4.4** estabelece e mantém o sistema de gestão."
              ),
              match(
                "Ligue cada subcláusula ao que ela pede.",
                [
                  ["4.1", "Fatores internos e externos e o papel da organização"],
                  ["4.2", "Quem é afetado e o que espera"],
                  ["4.3", "O que o sistema cobre, por escrito"],
                  ["4.4", "Estabelecer, manter e melhorar o sistema"],
                ],
                "Contexto, partes interessadas, escopo e o sistema em si."
              ),
              mc(
                "Uma área que cria e também opera seu próprio pipeline de agentes tem qual papel?",
                ["Desenvolvedora e usuária", "Fornecedora e reguladora", "Auditora e usuária", "Parceira e fornecedora"],
                "Ela constrói o sistema e o usa no dia a dia: desenvolvedora e usuária."
              ),
              tf(
                "O escopo do sistema de gestão pode ficar só combinado entre a equipe, sem registro.",
                false,
                "4.3 pede o escopo definido por escrito: quais sistemas, áreas e atividades entram."
              ),
              mc(
                "No pipeline que tria ideias, qual destes NÃO é parte interessada?",
                [
                  "A biblioteca de gráficos do painel",
                  "As pessoas que enviam ideias",
                  "Os gestores que avaliam as ideias",
                  "O jurídico da organização",
                ],
                "Parte interessada é quem afeta ou é afetado por uma decisão: pessoas e organizações, não ferramentas."
              ),
              fill(
                "4.1 pede que a organização entenda seu ___ em relação à IA: se desenvolve, fornece ou usa.",
                ["papel", "orçamento", "logotipo", "fornecedor"],
                "O papel muda quais riscos e controles fazem sentido."
              ),
              tf(
                "4.1 pede que a organização decida se a mudança climática é uma questão relevante para ela.",
                true,
                "Esse ponto entrou com a alteração de 2024 que levou o tema do clima às normas de gestão. Partes interessadas também podem ter requisitos ligados ao clima."
              ),
              mc(
                "O que 4.2 pede que a organização determine?",
                [
                  "Quem são as partes interessadas relevantes, o que elas exigem e o que disso o sistema vai cobrir",
                  "A lista de clientes atuais e o contrato de cada um",
                  "Os requisitos legais de IA e as multas previstas para cada um",
                  "O orçamento e o prazo que cada parte interessada aprova para o sistema",
                ],
                "São três passos: quem importa, o que essas partes exigem e o que disso o sistema de gestão vai cobrir."
              ),
              mc(
                "Ao definir o escopo (4.3), a organização leva em conta…",
                [
                  "As questões levantadas em 4.1 e os requisitos de 4.2",
                  "A opinião da diretoria e as metas de vendas do ano",
                  "Os sistemas que já têm certificação e seus fornecedores",
                  "O tamanho da equipe de TI e as ferramentas que ela usa",
                ],
                "O escopo nasce do contexto e das partes interessadas, e fica registrado como informação documentada."
              ),
            ],
          },
          {
            id: "u2l2",
            title: "Cláusula 5: liderança",
            items: [
              card(
                "A direção responde pela IA",
                "**5.1** A direção integra o sistema ao negócio, garante recursos e cobra resultados.\n**5.2** Uma **política de IA** curta, com compromissos, comunicada a todos.\n**5.3** **Papéis** e autoridades atribuídos e conhecidos."
              ),
              tf(
                "A alta direção pode deixar a liderança do sistema de gestão de IA com a equipe técnica.",
                false,
                "A alta direção responde por ele. A equipe técnica executa."
              ),
              match(
                "Ligue cada subcláusula ao que ela pede.",
                [
                  ["5.1", "Direção integra o sistema ao negócio e garante recursos"],
                  ["5.2", "Política curta com compromissos e base para objetivos"],
                  ["5.3", "Responsabilidades e autoridades atribuídas"],
                ],
                "Comprometimento, política e papéis."
              ),
              mc(
                "O que a política de IA precisa ser?",
                [
                  "Comunicada a todos na organização",
                  "Restrita à diretoria",
                  "Revisada só na certificação",
                  "Uma lista de todos os modelos usados",
                ],
                "Ela serve ao propósito da organização, dá base aos objetivos, assume compromissos e é comunicada."
              ),
              mc(
                "Segundo 5.2, quem estabelece a política de IA?",
                [
                  "A alta direção",
                  "O fornecedor do modelo",
                  "O auditor externo",
                  "Cada desenvolvedor",
                ],
                "A política é da alta direção. Um comitê com patrocínio executivo é um jeito comum de fazer isso."
              ),
              tf(
                "Nomear um dono para cada sistema de IA é um bom jeito de atender 5.3.",
                true,
                "5.3 pede papéis atribuídos e conhecidos. Um dono por sistema deixa isso claro."
              ),
            ],
          },
        ],
      },
      {
        id: "u3",
        title: "Planejamento",
        hint: "Cláusula 6, o coração da norma",
        color: "amber",
        lessons: [
          {
            id: "u3l1",
            title: "Avaliar riscos de IA",
            items: [
              card(
                "Riscos com critério",
                "**6.1.1** pede critérios que separam risco **aceitável de inaceitável**.\n\n**6.1.2** pede um processo **definido e repetível**: identificar, analisar (consequência e probabilidade) e avaliar contra os critérios. A ISO/IEC 23894 orienta como fazer."
              ),
              order(
                "Ordene o caminho de um risco.",
                [
                  "Identificar o risco",
                  "Analisar consequência e probabilidade",
                  "Avaliar contra os critérios",
                  "Tratar o risco",
                ],
                "Avaliar (6.1.2) vem antes de tratar (6.1.3)."
              ),
              mc(
                "Os critérios de 6.1.1 servem para separar…",
                [
                  "Risco aceitável de inaceitável",
                  "Dados bons de dados ruins",
                  "Modelos caros de baratos",
                  "Projetos novos de antigos",
                ],
                "Sem critério, cada avaliação vira opinião."
              ),
              mc(
                "Na análise de um risco, o que se combina?",
                ["Consequência e probabilidade", "Custo do projeto e prazo de entrega", "Acurácia e latência do modelo", "Escopo e orçamento aprovado"],
                "Quão grave seria e quão provável é."
              ),
              tf(
                "Toda avaliação de riscos de IA deve dar resultados consistentes e comparáveis se for repetida.",
                true,
                "Se outra pessoa refizer, deve chegar a resultados comparáveis."
              ),
              tf(
                "Para a norma, o efeito de um risco pode ser positivo.",
                true,
                "Risco é o efeito da incerteza, um desvio do esperado, para melhor ou para pior. Por isso a cláusula 6 fala em riscos e oportunidades."
              ),
              fill(
                "“O agente favorece ideias de áreas com mais histórico” é um risco de ___.",
                ["justiça (fairness)", "disponibilidade", "impacto ambiental", "manutenibilidade"],
                "Tratamento desigual entre grupos é questão de justiça, um dos objetivos do Anexo C."
              ),
            ],
          },
          {
            id: "u3l2",
            title: "Tratar riscos e a Declaração",
            items: [
              card(
                "Do risco ao controle",
                "**6.1.3** escolhe como tratar cada risco, define os controles e **confere contra o Anexo A** para não esquecer nenhum.\n\nDaqui saem a **Declaração de Aplicabilidade** e o plano de tratamento, com o **risco residual** aceito pelos responsáveis."
              ),
              match(
                "Ligue cada forma de tratar um risco ao que ela faz.",
                [
                  ["Reduzir", "Aplicar um controle que diminui o risco"],
                  ["Evitar", "Deixar de fazer a atividade"],
                  ["Transferir", "Repassar a terceiros, como em contrato"],
                  ["Aceitar", "Conviver com o risco, de forma consciente"],
                ],
                "As quatro saídas clássicas do tratamento de riscos."
              ),
              tf(
                "Todos os 38 controles do Anexo A são obrigatórios.",
                false,
                "Nenhum é obrigatório por si só. A organização escolhe os que tratam seus riscos e justifica os que ficam de fora."
              ),
              tf(
                "A organização pode criar controles próprios, além dos do Anexo A.",
                true,
                "Ela pode não precisar de todos os controles do Anexo A, e também pode ir além dele. Tudo isso aparece na Declaração de Aplicabilidade."
              ),
              mc(
                "Por que comparar os controles escolhidos com o Anexo A?",
                [
                  "Para não esquecer nenhum controle necessário",
                  "Porque todos precisam ser implantados",
                  "Para calcular o preço da certificação",
                  "Para escolher o fornecedor do modelo",
                ],
                "O Anexo A funciona como rede de segurança da escolha."
              ),
              mc(
                "O que a Declaração de Aplicabilidade registra?",
                [
                  "Os controles necessários e por que cada controle do Anexo A entra ou fica de fora",
                  "A lista de modelos em produção e quem é dono de cada um",
                  "O orçamento do comitê de IA e como ele será gasto no ano",
                  "As atas das reuniões da direção sobre riscos de IA",
                ],
                "Ela justifica controle por controle. Em inglês: Statement of Applicability (SoA)."
              ),
              fill(
                "O risco que sobra depois do tratamento é o risco ___.",
                ["residual", "inerente", "zero", "secundário"],
                "E ele precisa ser aceito por quem tem autoridade."
              ),
            ],
          },
          {
            id: "u3l3",
            title: "Impacto e objetivos",
            items: [
              card(
                "Para além da empresa",
                "**6.1.4** avalia o **impacto do sistema de IA** em pessoas, grupos e na sociedade. O resultado alimenta a avaliação de riscos.\n\n**6.2** pede **objetivos mensuráveis** (quando der), com ação, recursos, responsável, prazo e forma de avaliar. **6.3** pede mudanças planejadas."
              ),
              mc(
                "A avaliação de impacto olha principalmente para…",
                ["Pessoas, grupos e a sociedade", "O lucro da empresa", "O tempo de resposta do sistema", "O custo de nuvem"],
                "Risco olha para a organização; impacto olha para quem é afetado."
              ),
              tf(
                "O resultado da avaliação de impacto alimenta a avaliação de riscos.",
                true,
                "6.1.4 entrega insumos para 6.1.2."
              ),
              tf(
                "A avaliação de impacto considera também o mau uso previsível do sistema.",
                true,
                "Além do uso previsto, ela olha para o mau uso que dá para prever, o contexto técnico e social e as jurisdições aplicáveis."
              ),
              mc(
                "Qual destes está no formato que 6.2 pede?",
                [
                  "Revisar por humanos 10% das ideias descartadas a cada mês, pelo dono do pipeline, medido no painel",
                  "Usar IA de forma ética e responsável em todas as áreas da organização",
                  "Ser referência em IA no setor até o fim da próxima gestão",
                  "Melhorar continuamente a qualidade das respostas dos agentes de IA",
                ],
                "Tem ação, responsável, prazo e forma de medir. Os outros são intenções."
              ),
              mc(
                "Qual norma ajuda a fazer a avaliação de impacto?",
                ["ISO/IEC 42005", "ISO/IEC 42006", "ISO/IEC 27001", "ISO/IEC 38507"],
                "A 42005, publicada em maio de 2025, trata da avaliação de impacto de sistemas de IA."
              ),
              fill(
                "6.3 pede que mudanças no sistema de gestão sejam feitas de forma ___.",
                ["planejada", "imediata", "anônima", "automática"],
                "Mudar sem planejar é a receita para quebrar controles."
              ),
            ],
          },
        ],
      },
      {
        id: "u4",
        title: "Apoio e operação",
        hint: "Cláusulas 7 e 8",
        color: "plum",
        lessons: [
          {
            id: "u4l1",
            title: "Cláusula 7: apoio",
            items: [
              card(
                "Gente preparada, registros em ordem",
                "**7.1** recursos. **7.2** competência definida e **comprovada**. **7.3** conscientização: todos conhecem a política.\n**7.4** comunicação: o que, quando, a quem, por onde. **7.5** informação documentada, com controle de versão e acesso."
              ),
              match(
                "Ligue cada subcláusula ao que ela pede.",
                [
                  ["7.2 Competência", "Definir e comprovar as habilidades"],
                  ["7.3 Conscientização", "Todos conhecem a política e seu papel"],
                  ["7.4 Comunicação", "O que, quando, a quem e por qual canal"],
                  ["7.5 Informação documentada", "Documentos com controle de versão e acesso"],
                ],
                "Apoio é o que mantém o sistema de pé."
              ),
              tf(
                "Para atender 7.2, basta declarar que a equipe é competente.",
                false,
                "É preciso comprovar, por exemplo com formação, experiência ou registros de treinamento."
              ),
              mc(
                "Uma trilha curta de capacitação para quem cria agentes atende principalmente…",
                ["7.2 Competência", "7.4 Comunicação", "7.5 Informação documentada", "9.2 Auditoria interna"],
                "Capacitar quem trabalha com IA é a forma mais direta de garantir competência."
              ),
              mc(
                "Quais competências o guia cita como necessárias?",
                ["IA, dados, jurídico e ética", "Programação, infraestrutura e redes", "Estatística, finanças e marketing", "Gestão de projetos, vendas e design"],
                "Governar IA pede mais do que saber programar."
              ),
              tf(
                "Conscientização inclui saber o que acontece se a política não for seguida.",
                true,
                "7.3 cobre a política, a contribuição de cada um e as consequências de não seguir."
              ),
            ],
          },
          {
            id: "u4l2",
            title: "Cláusula 8: operação",
            items: [
              card(
                "O planejado vira rotina",
                "**8.1** executa processos e controles, inclusive o que é terceirizado, e controla mudanças.\n**8.2** e **8.4** refazem as avaliações de risco e de impacto em intervalos planejados e **sempre que houver mudança significativa**.\n**8.3** aplica o plano de tratamento e checa se funciona."
              ),
              tf(
                "A avaliação de riscos de IA é feita uma vez, no começo, e pronto.",
                false,
                "8.2 pede refazê-la em intervalos planejados e a cada mudança significativa."
              ),
              mc(
                "A equipe vai trocar o modelo de linguagem do pipeline. O que a norma espera?",
                [
                  "Nova avaliação de risco e de impacto antes de ir para produção",
                  "Atualizar a documentação depois que a troca já estiver no ar",
                  "Avisar o auditor externo na próxima visita de manutenção",
                  "Nada, desde que o fornecedor do novo modelo seja o mesmo",
                ],
                "Trocar o modelo é mudança significativa: dispara 8.2 e 8.4."
              ),
              match(
                "Ligue cada subcláusula ao que ela pede.",
                [
                  ["8.1", "Executar processos e controles, inclusive terceirizados"],
                  ["8.2", "Refazer a avaliação de riscos"],
                  ["8.3", "Aplicar o plano de tratamento e checar"],
                  ["8.4", "Refazer a avaliação de impacto e guardar"],
                ],
                "A cláusula 8 espelha a 6, agora na prática."
              ),
              fill(
                "A cláusula 6 planeja; a cláusula 8 ___ o planejado em cada sistema.",
                ["executa", "audita", "aprova", "descarta"],
                "Planejar e fazer: P e D do PDCA."
              ),
            ],
          },
        ],
      },
      {
        id: "u5",
        title: "Avaliação e melhoria",
        hint: "Cláusulas 9 e 10",
        color: "slate",
        lessons: [
          {
            id: "u5l1",
            title: "Cláusula 9: provar com dados",
            items: [
              card(
                "Está funcionando? Como sabemos?",
                "**9.1** define o que medir, como, quando medir e quando analisar.\n**9.2** mantém um programa de **auditoria interna** com auditores imparciais e resultados levados aos gestores pertinentes.\n**9.3** a direção faz a **análise crítica** periódica e decide melhorias."
              ),
              match(
                "Ligue cada subcláusula ao que ela pede.",
                [
                  ["9.1", "O que medir, como, quando medir e quando analisar"],
                  ["9.2", "Programa de auditorias com critérios e escopo"],
                  ["9.3", "A direção revisa o sistema e decide melhorias"],
                ],
                "Medir, auditar e revisar."
              ),
              mc(
                "Como devem ser os auditores internos?",
                ["Imparciais", "Do próprio time do sistema auditado", "Sempre de fora da empresa", "Do fornecedor do modelo"],
                "Imparcialidade é o requisito. Podem ser da casa, desde que não auditem o próprio trabalho."
              ),
              tf(
                "Os resultados da auditoria interna precisam ser reportados aos gestores pertinentes.",
                true,
                "9.2 pede que os resultados cheguem aos gestores das áreas envolvidas."
              ),
              mc(
                "Qual é um bom exemplo de 9.1?",
                [
                  "Painel com taxa de revisão humana, incidentes e desvio de qualidade",
                  "A política de IA publicada na intranet e assinada pela direção",
                  "O contrato com o fornecedor do modelo e as regras de suporte",
                  "O plano de capacitação do ano com a lista de cursos",
                ],
                "9.1 é sobre medir. Um painel com indicadores é a cara disso."
              ),
              mc(
                "O que entra na análise crítica pela direção?",
                [
                  "Ações anteriores, mudanças, desempenho, auditorias e oportunidades",
                  "O orçamento do ano, a folha de pagamento e as metas de venda",
                  "Os incidentes graves do ano e quanto cada um custou",
                  "A opinião do patrocinador, o cronograma e a divulgação do projeto",
                ],
                "É uma revisão ampla do sistema, que termina em decisões de melhoria."
              ),
            ],
          },
          {
            id: "u5l2",
            title: "Cláusula 10: aprender com erros",
            items: [
              card(
                "O sistema aprende",
                "**10.1** melhoria contínua: o sistema fica cada vez mais adequado e eficaz.\n\n**10.2** não conformidade e ação corretiva: reagir, achar a **causa**, corrigir, verificar se funcionou e registrar."
              ),
              order(
                "Ordene os passos diante de uma não conformidade.",
                ["Reagir ao problema", "Achar a causa", "Corrigir", "Verificar se a correção funcionou", "Registrar"],
                "Sem achar a causa, o problema volta."
              ),
              tf(
                "Corrigir o efeito do problema já basta como ação corretiva.",
                false,
                "Ação corretiva elimina a causa para que o problema não se repita."
              ),
              mc(
                "O que é uma não conformidade?",
                ["Um requisito que não foi atendido", "Uma ideia de melhoria registrada pela equipe", "Um risco que a direção decidiu aceitar", "Uma auditoria externa sem aviso prévio"],
                "Simples assim: algo que deveria acontecer e não aconteceu."
              ),
              mc(
                "Um agente expôs um dado pessoal. O que 10.2 espera?",
                [
                  "Ação corretiva com análise de causa e, por exemplo, um novo controle de filtragem",
                  "Apagar os registros do incidente para proteger os dados expostos",
                  "Desligar o agente de vez e seguir em frente sem registrar nada",
                  "Esperar a próxima auditoria externa para decidir o que fazer",
                ],
                "Reagir, achar a causa, corrigir, verificar e registrar."
              ),
              fill(
                "10.1 pede que o sistema fique cada vez mais adequado e ___.",
                ["eficaz", "barato", "rápido", "automatizado"],
                "Adequado, suficiente e eficaz: é o espírito da melhoria contínua."
              ),
            ],
          },
        ],
      },
      {
        id: "u6",
        title: "Anexo A: controles",
        hint: "38 controles em 9 objetivos",
        color: "rust",
        lessons: [
          {
            id: "u6l1",
            title: "Visão geral do Anexo A",
            items: [
              card(
                "38 controles, 9 objetivos",
                "O Anexo A traz **38 controles** de referência em **9 objetivos**, numerados de **A.2 a A.10**.\n\nNenhum é obrigatório por si só: a organização escolhe os que tratam seus riscos (6.1.3) e justifica na Declaração de Aplicabilidade o que entra e o que fica de fora."
              ),
              mc("Quantos controles tem o Anexo A?", ["38", "93", "9", "42"], "São 38. (93 é a contagem da ISO/IEC 27001:2022, que costuma confundir.)"),
              mc("Em quantos objetivos eles se agrupam?", ["9", "4", "10", "38"], "Nove objetivos, de A.2 a A.10."),
              fill("Os objetivos do Anexo A vão de A.2 a A.___.", ["10", "9", "12", "38"], "A.2 até A.10: nove grupos."),
              tf(
                "A organização justifica na Declaração de Aplicabilidade os controles que inclui e os que deixa de fora.",
                true,
                "Isso é o coração da Declaração de Aplicabilidade."
              ),
              mc(
                "Qual é o maior objetivo do Anexo A?",
                ["A.6 Ciclo de vida do sistema de IA", "A.2 Políticas de IA", "A.7 Dados", "A.10 Terceiros e clientes"],
                "A.6 tem 9 controles: A.6.1 (2) e A.6.2 (7)."
              ),
            ],
          },
          {
            id: "u6l2",
            title: "A.2 a A.5",
            items: [
              card(
                "Política, pessoas, recursos, impacto",
                "**A.2 Políticas** (3): política, alinhamento com outras políticas, revisão.\n**A.3 Organização interna** (2): papéis e canal para relatar preocupações.\n**A.4 Recursos** (5): documentar os recursos, e em separado dados, ferramentas, computação e pessoas.\n**A.5 Avaliação de impactos** (4): ter o processo, documentar os resultados e avaliar o impacto em pessoas e na sociedade."
              ),
              match(
                "Ligue cada objetivo à pergunta que ele faz.",
                [
                  ["A.2", "A política existe e é revista?"],
                  ["A.3", "Quem responde, e como alguém levanta um problema?"],
                  ["A.4", "De que dados, máquinas e pessoas o sistema depende?"],
                  ["A.5", "Quem pode ser prejudicado?"],
                ],
                "Cada objetivo responde uma pergunta prática."
              ),
              mc(
                "Um canal para colaboradores relatarem preocupações com IA é controle de…",
                ["A.3 Organização interna", "A.2 Políticas", "A.8 Informação para partes interessadas", "A.9 Uso"],
                "A.3 tem dois controles: papéis e responsabilidades, e o canal para relatar preocupações."
              ),
              mc("Quantos controles tem o A.4 Recursos?", ["5", "2", "3", "9"], "Documentação de recursos, dados, ferramentas, computação e pessoas."),
              tf(
                "A.2 inclui alinhar a política de IA com outras políticas, como segurança e privacidade.",
                true,
                "A política de IA precisa conversar com as demais."
              ),
              mc(
                "A.5 considera o impacto em…",
                ["Indivíduos, grupos e sociedade", "Clientes pagantes e acionistas", "Reputação e valor de mercado", "Desenvolvedores e fornecedores"],
                "Tem processo, documentação, impacto em indivíduos e grupos, e impacto na sociedade."
              ),
            ],
          },
          {
            id: "u6l3",
            title: "A.6 a A.10",
            items: [
              card(
                "Ciclo de vida, dados, transparência, uso, terceiros",
                "**A.6 Ciclo de vida** (9): do requisito à operação, com documentação técnica e logs.\n**A.7 Dados** (5): gestão de dados, aquisição, qualidade, proveniência, preparação.\n**A.8 Informação** (4): informação para usuários, canal para relatar impactos adversos, aviso de incidentes, obrigações de informar.\n**A.9 Uso** (3): processos e objetivos de uso responsável, uso conforme o previsto.\n**A.10 Terceiros e clientes** (3): dividir responsabilidades, fornecedores, clientes."
              ),
              match(
                "Ligue cada objetivo ao seu tema.",
                [
                  ["A.7", "Qualidade, proveniência e preparação dos dados"],
                  ["A.8", "Documentação para usuários e aviso de incidentes"],
                  ["A.9", "Usar só para o fim previsto"],
                  ["A.10", "Responsabilidades com fornecedores e clientes"],
                ],
                "Dados, transparência, uso e terceiros."
              ),
              mc(
                "O registro de eventos (logs) fica em qual objetivo?",
                ["A.6 Ciclo de vida", "A.4 Recursos", "A.7 Dados", "A.8 Informação"],
                "Logs são um dos controles de ciclo de vida, ao lado de documentação técnica e monitoramento."
              ),
              tf(
                "O registro de eventos pode ficar desligado enquanto o sistema está em uso.",
                false,
                "A organização decide em que fases registrar, mas no mínimo enquanto o sistema está em uso."
              ),
              mc(
                "Como o A.6 se divide?",
                ["A.6.1 com 2 controles e A.6.2 com 7", "A.6.1 com 5 controles e A.6.2 com 4", "Não se divide: são 9 controles soltos", "A.6.1 a A.6.9, um controle em cada"],
                "A.6.1 é a orientação da gestão para o desenvolvimento; A.6.2 é o ciclo de vida."
              ),
              tf(
                "Num pipeline com modelos de terceiros, A.10 e A.7 costumam pesar mais.",
                true,
                "Boa parte do risco mora no fornecedor e nos dados."
              ),
            ],
          },
          {
            id: "u6l4",
            title: "Anexo A na prática",
            items: [
              card(
                "Qual controle é esse?",
                "Agora é treinar o olho: diante de uma prática real, reconhecer o objetivo do Anexo A a que ela pertence."
              ),
              match(
                "Ligue cada prática ao objetivo do Anexo A.",
                [
                  ["Registrar de onde veio o conjunto de dados de teste", "A.7 Dados"],
                  ["Contrato que diz quem responde por falhas do modelo", "A.10 Terceiros"],
                  ["Listar as GPUs e ferramentas de que o sistema depende", "A.4 Recursos"],
                  ["Critérios de validação antes de ir para produção", "A.6 Ciclo de vida"],
                ],
                "Dados, terceiros, recursos e ciclo de vida."
              ),
              mc(
                "Avisar os colaboradores que a triagem usa IA e como contestar uma decisão é…",
                ["A.8 Informação para partes interessadas", "A.3 Organização interna", "A.9 Uso de sistemas de IA", "A.2 Políticas relacionadas à IA"],
                "Quem é afetado precisa saber o que o sistema faz e como avisar de um problema."
              ),
              mc(
                "Impedir que o agente de triagem seja usado para avaliar desempenho de pessoas é…",
                ["A.9 Uso de sistemas de IA", "A.5 Avaliação de impactos", "A.7 Dados", "A.10 Terceiros"],
                "A.9 garante o uso só para o fim previsto."
              ),
              mc(
                "Revisar a política de IA todo ano é…",
                ["A.2 Políticas de IA", "A.3 Organização interna", "A.6 Ciclo de vida", "A.8 Informação"],
                "Revisão da política é um dos três controles de A.2."
              ),
              mc(
                "Registrar quem pode ser prejudicado pelo sistema, e como, é…",
                ["A.5 Avaliação de impactos", "A.4 Recursos para sistemas de IA", "A.9 Uso de sistemas de IA", "A.7 Dados para sistemas de IA"],
                "A.5 cobre o processo, a documentação e os impactos em pessoas, grupos e sociedade."
              ),
            ],
          },
        ],
      },
      {
        id: "u7",
        title: "Anexos B, C e D",
        hint: "Como e por quê",
        color: "olive",
        lessons: [
          {
            id: "u7l1",
            title: "Anexos B e D",
            items: [
              card(
                "Como fazer, e onde encaixar",
                "**B** (normativo) explica, controle por controle, como implementar o Anexo A. Usa **recomendação** e a organização pode adaptar.\n\n**D** (informativo) mostra que o sistema vale para qualquer setor e como integrá-lo à 27001, à 9001 ou à 27701."
              ),
              tf(
                "O Anexo B usa linguagem de recomendação, e a organização pode adaptar.",
                true,
                "O B orienta como fazer. A organização pode estender, mudar ou criar sua própria forma de implementar."
              ),
              mc(
                "Quando vale consultar o Anexo B?",
                [
                  "Ao desenhar ou auditar um controle específico",
                  "Ao definir o escopo do sistema de gestão",
                  "Ao escolher o organismo que vai certificar",
                  "Ao calcular o orçamento do comitê de IA",
                ],
                "Ele detalha a implementação de cada controle."
              ),
              mc(
                "Você quer juntar a 42001 com a 27001 num sistema integrado. Qual anexo ajuda?",
                ["Anexo D", "Anexo A", "Anexo B", "Anexo C"],
                "O Anexo D trata de setores e de integração com outras normas de gestão."
              ),
              tf(
                "A 42001 foi pensada para empresas de tecnologia.",
                false,
                "O Anexo D reforça: vale para qualquer setor."
              ),
              mc(
                "Qual destes setores o Anexo D cita como exemplo?",
                ["Saúde", "Turismo", "Varejo de moda", "Entretenimento"],
                "Os exemplos são saúde, defesa, transporte, finanças, emprego e energia."
              ),
              tf(
                "A Declaração de Aplicabilidade precisa justificar cada orientação do Anexo B.",
                false,
                "Ela justifica os controles. As orientações do Anexo B não precisam ser justificadas nela."
              ),
            ],
          },
          {
            id: "u7l2",
            title: "Anexo C: objetivos e riscos",
            items: [
              card(
                "Uma lista para não esquecer nada",
                "**C.2** lista **11 objetivos** possíveis, como responsabilização, justiça, privacidade, robustez, transparência e impacto ambiental.\n\n**C.3** lista **7 fontes de risco**, como nível de automação, falta de explicabilidade, hardware e maturidade da tecnologia. As listas **não são completas**."
              ),
              sort(
                "Separe objetivos (C.2) de fontes de risco (C.3).",
                ["Objetivo", "Fonte de risco"],
                [
                  ["Robustez", 0],
                  ["Nível de automação", 1],
                  ["Privacidade", 0],
                  ["Problemas de hardware", 1],
                  ["Responsabilização", 0],
                  ["Complexidade do ambiente", 1],
                ],
                "Objetivos são o que se quer garantir; fontes de risco são de onde o problema pode vir."
              ),
              mc(
                "Qual destes é fonte de risco (C.3)?",
                ["Maturidade da tecnologia", "Transparência e explicabilidade", "Justiça", "Manutenibilidade"],
                "Atenção: “transparência” é objetivo; “falta de transparência” é fonte de risco."
              ),
              fill("C.2 lista ___ objetivos possíveis.", ["11", "7", "9", "38"], "Onze objetivos. Sete fontes de risco."),
              tf(
                "As listas do Anexo C são completas.",
                false,
                "A própria norma avisa que não são. Servem de ponto de partida."
              ),
              mc(
                "No pipeline de triagem, quais fontes de risco mais pedem controle?",
                [
                  "Nível de automação e falta de explicabilidade",
                  "Problemas de hardware e complexidade do ambiente",
                  "Maturidade da tecnologia e hardware",
                  "Nenhuma, porque o modelo é de terceiros",
                ],
                "O agente decide sozinho e nem sempre explica por quê."
              ),
            ],
          },
        ],
      },
      {
        id: "u8",
        title: "Vocabulário e normas",
        hint: "Glossário e normas vizinhas",
        color: "blue",
        lessons: [
          {
            id: "u8l1",
            title: "Termos-chave 1",
            items: [
              card(
                "Palavras que caem em prova",
                "Muitos termos da 42001 vêm da **ISO/IEC 22989**. Aqui o foco é entender, não decorar a definição oficial."
              ),
              match(
                "Ligue cada termo ao seu sentido.",
                [
                  ["SGIA", "Políticas, papéis e processos para governar a IA"],
                  ["Parte interessada", "Quem afeta ou é afetado por uma decisão"],
                  ["Controle", "Medida que mantém ou modifica um risco"],
                  ["Uso pretendido", "O fim para o qual o sistema foi feito"],
                ],
                "Quatro termos que aparecem o tempo todo."
              ),
              mc(
                "Proveniência de dados é…",
                [
                  "O registro de onde os dados vieram e por onde passaram",
                  "A qualidade estatística dos dados usados no treino",
                  "O dono legal dos dados e o contrato de uso",
                  "O formato do arquivo e o tamanho da base",
                ],
                "É a história do dado, do início até o uso."
              ),
              mc(
                "Informação documentada é…",
                [
                  "Os documentos e registros mantidos e controlados",
                  "Todo e-mail ou mensagem trocada pela equipe",
                  "O manual do usuário de cada sistema de IA",
                  "A política de IA publicada na intranet",
                ],
                "Inclui o que a norma exige e o que a organização julga necessário."
              ),
              fill(
                "SoA é a sigla em inglês de Declaração de ___.",
                ["Aplicabilidade", "Conformidade", "Auditoria", "Riscos"],
                "Statement of Applicability."
              ),
            ],
          },
          {
            id: "u8l2",
            title: "Termos-chave 2",
            items: [
              match(
                "Ligue cada termo ao seu sentido.",
                [
                  ["Não conformidade", "Um requisito não atendido"],
                  ["Ação corretiva", "Eliminar a causa para não repetir"],
                  ["Risco residual", "O que sobra depois do tratamento"],
                  ["Análise crítica pela direção", "Revisão periódica pela alta direção"],
                ],
                "Termos do lado do “checar” e “agir”."
              ),
              mc(
                "Qual a diferença entre avaliação de riscos e avaliação de impacto?",
                [
                  "Riscos olha para a organização; impacto olha para pessoas, grupos e sociedade",
                  "São a mesma análise, só com nomes diferentes em cada cláusula",
                  "Riscos é a parte técnica; impacto é a parte financeira",
                  "Impacto só é exigido quando a organização busca certificação",
                ],
                "As duas se conversam: o impacto alimenta a avaliação de riscos."
              ),
              mc(
                "Um sistema de IA, em palavras simples, gera…",
                [
                  "Previsões, recomendações, conteúdo ou decisões a partir de objetivos definidos por pessoas",
                  "Textos e imagens, sempre a partir de dados públicos da internet",
                  "Saídas de qualquer tipo, sem nenhum objetivo definido por pessoas",
                  "Respostas fixas, programadas linha a linha por pessoas",
                ],
                "O objetivo vem das pessoas; as saídas variam."
              ),
              tf(
                "Boa parte da terminologia da 42001 vem da ISO/IEC 22989.",
                true,
                "A 22989 é a norma de conceitos e terminologia de IA."
              ),
            ],
          },
          {
            id: "u8l3",
            title: "Normas vizinhas",
            items: [
              card(
                "Quem ajuda a 42001",
                "**22989** termos. **23894** riscos. **42005** impacto. **42006** certificadoras. **27001** segurança da informação. **38507** governança."
              ),
              match(
                "Ligue cada norma ao seu assunto.",
                [
                  ["22989", "Conceitos e terminologia de IA"],
                  ["23894", "Gestão de riscos de IA"],
                  ["42005", "Avaliação de impacto"],
                  ["42006", "Organismos de certificação"],
                ],
                "Cada uma ajuda numa parte do sistema."
              ),
              mc(
                "Qual norma ajuda a montar os processos de 6.1.2, 6.1.3, 8.2 e 8.3?",
                ["ISO/IEC 23894", "ISO/IEC 42005", "ISO/IEC 22989", "ISO/IEC 38507"],
                "Todas essas subcláusulas tratam de risco: é a 23894."
              ),
              mc(
                "A ISO/IEC 38507 trata de…",
                [
                  "Implicações do uso de IA para a governança da organização",
                  "Requisitos de segurança da informação para a organização",
                  "Como fazer a avaliação de impacto de um sistema de IA",
                  "Termos e definições usados em IA",
                ],
                "Ajuda no papel do conselho e da alta direção (cláusula 5)."
              ),
              tf(
                "A ISO/IEC 42005 foi publicada em maio de 2025.",
                true,
                "Sim, a norma de avaliação de impacto saiu em maio de 2025."
              ),
            ],
          },
          {
            id: "u8l4",
            title: "Termos da cláusula 3",
            items: [
              card(
                "O que a norma define",
                "A cláusula 3 usa os termos da **ISO/IEC 22989**, a única referência normativa, e acrescenta os termos comuns às normas de gestão: risco, controle, auditoria, eficácia, desempenho e outros."
              ),
              mc(
                "Qual é a única referência normativa da ISO/IEC 42001?",
                ["ISO/IEC 22989", "ISO/IEC 27001", "ISO 31000", "ISO/IEC 23894"],
                "Os termos e conceitos da 22989 valem dentro da 42001."
              ),
              match(
                "Ligue cada termo ao seu sentido.",
                [
                  ["Alta direção", "Quem dirige e controla a organização no nível mais alto"],
                  ["Órgão de governança", "Quem presta contas pelo desempenho, como um conselho"],
                  ["Eficácia", "Quanto do planejado foi feito e alcançado"],
                  ["Desempenho", "Um resultado que se pode medir"],
                ],
                "Em organizações pequenas, o órgão de governança e a alta direção podem ser as mesmas pessoas."
              ),
              tf(
                "A auditoria interna pode ser feita por uma empresa externa contratada pela organização.",
                true,
                "Interna quer dizer em nome da própria organização, não necessariamente feita por gente da casa."
              ),
              mc(
                "Pela definição da norma, a avaliação de impacto do sistema de IA é…",
                [
                  "Um processo formal e documentado para identificar, avaliar e tratar impactos em pessoas, grupos e sociedades",
                  "Uma conversa informal com os usuários depois do lançamento do sistema",
                  "Um teste de desempenho e de vieses do modelo antes de ir para produção",
                  "Uma estimativa de custo, prazo e retorno do projeto de IA",
                ],
                "Formal e documentado: não basta pensar no assunto, tem de ficar registrado."
              ),
              tf(
                "Um controle implantado garante o efeito esperado sobre o risco.",
                false,
                "A norma lembra que um controle nem sempre tem o efeito pretendido. Por isso 8.3 pede verificar se ele funciona."
              ),
              mc(
                "Qualidade de dados, para a norma, é…",
                [
                  "Dados que atendem aos requisitos da organização para um contexto específico",
                  "Dados sem nenhum erro de digitação ou valor faltando",
                  "Dados coletados há menos de um ano, direto na fonte original",
                  "Dados vindos apenas de fontes públicas e oficiais",
                ],
                "Qualidade depende do contexto: o mesmo dado pode servir para um uso e não para outro."
              ),
            ],
          },
        ],
      },
    ],
  };
})();
