// Gera plano_completo_cld.md: o plano inteiro do Projeto Verão 27 num arquivo só,
// para o Lucas passar a outro assistente. As sessões e as fichas técnicas vêm do
// manual_treino_cld.js (mesma fonte do PDF); o resto é o resumo da ficha.
// Uso: NODE_PATH=$(npm root -g) node plano_completo_cld.js
const fs = require('fs');
const path = require('path');
const { EX, SESSOES, AQ, sequencia, resumo, ATUALIZADO } = require('./manual_treino_cld.js');

const cell = t => String(t).replace(/\|/g, '/').replace(/\n/g, ' ');
const tabela = (head, rows) => [
  '| ' + head.join(' | ') + ' |',
  '|' + head.map(() => '---').join('|') + '|',
  ...rows.map(r => '| ' + r.map(cell).join(' | ') + ' |'),
].join('\n');

const sessoesMd = SESSOES.map(S => `### ${S.nome} (${S.dur})

**Resumo**

${tabela(['Exercício', 'Séries × repetições', 'Descanso'], resumo(S))}

**Sequência exata** (a coluna "Depois" é o descanso; "—" = vai direto para o próximo)

${tabela(['#', 'Exercício', 'Reps', 'Depois'], sequencia(S))}`).join('\n\n');

const usados = [];
SESSOES.forEach(S => S.blocos.forEach(B => B.itens.forEach(it => { if (!usados.includes(it.ex)) usados.push(it.ex); })));
const fichasMd = usados.map(k => { const e = EX[k]; return `### ${e.nome}
- **Posição:** ${e.posicao}
- **Pegada:** ${e.pegada}
- **Execução:** ${e.execucao}
- **Respiração:** ${e.respiracao}
- **Erros comuns:** ${e.erros}
- **Onde sente:** ${e.onde}`; }).join('\n\n');

const md = `# Projeto Verão 27 · plano completo (treino, progressão e dieta)

**Lucas** · atualizado em ${ATUALIZADO}

> Este arquivo tem tudo o que está em vigor: quem eu sou, como eu treino, como a progressão funciona, onde estou em cada exercício, a dieta e o que está em aberto. Serve para outro assistente continuar de onde parou.

---

## 0. Como me orientar

- **Números exatos** em tudo (reps, séries, gramas, horários). Nunca faixas como "6–15".
- **Água sempre com horário e quantidade.** Se não estiver escrito, eu não tomo.
- **No dia do treino:** só a sequência enxuta, linha por linha. Exemplo: "Flexão 11 → Serrote esq. 20 → Serrote dir. 20 → ⏸ 90 s".
- **Técnica detalhada** (posição, pegada, execução com tempo de subida e descida, respiração, erros comuns) só para exercício novo ou quando eu pedir. Aí quero o máximo de detalhe.
- **Depois de cada treino** eu conto as reps de cada série e se foi **no limite** (sobrou 0–1) ou se **sobrou muito** (5 ou mais). A próxima meta sai das regras da seção 6.
- **Shake:** pode sempre aumentar, até eu dizer que não aguento.
- **Academia:** só vira meta quando o nível mais difícil que dá para fazer em casa ficar fácil. Até lá, toda progressão é em casa.
- Português, de igual para igual, direto. Estimativa sinalizada como estimativa.

## 1. Perfil e objetivo

| Item | Valor |
|---|---|
| Altura | 1,85 m |
| Peso | 66 kg em 28/09/2026 · **≈ 68 kg** relatado em 02/12 (a balança estragou; data da pesagem incerta) |
| Medidas em 28/09 | cintura 72 · braço relaxado 24 · braço contraído 28 · coxa 47 · panturrilha 33 (cm) |
| Projeto | Bulk limpo de **28/09/2026 a 03/01/2027** |
| Meta de peso | **69,5 a 71,5 kg em 03/01**, ganhando 0,2 a 0,4 kg por semana |
| Prioridade | **Peito, costas, ombros e braços** → depois **abdômen** → pernas em manutenção |
| O que eu quero ver | peito e braço maiores; ombro mais largo; preencher o "buraco" entre o peito e o ombro, logo abaixo da clavícula (parte de cima do peito + frente e lado do ombro); costas; depois tanquinho |

## 2. Onde e com o quê eu treino

- **Em casa.** Halteres de **3 kg e 5 kg** (um par de cada), cadeira com encosto, sofá, mesa, livro grosso, mochila (dá para carregar 8 ou 12 kg).
- Ir à academia de vez em quando é opcional; o plano não depende dela.

## 3. Rotina

- Trabalho às 9h30, às vezes presencial.
- Leio a Bíblia por volta das 8h50.
- Sábado: célula às 17h30 + culto. Domingo: livre.
- Jogo futebol de vez em quando.
- Minha frequência tem sido irregular: já fiquei 7 dias sem treinar duas vezes em dezembro. Combinamos que, se não der para manter os 5 dias, monta-se um plano com menos dias por semana (ex.: 3 dias fixos). Ainda não decidi.

## 4. Semana de treino: superior e inferior alternados

| Dia | Seg | Ter | Qua | Qui | Sex | Sáb/Dom |
|---|---|---|---|---|---|---|
| Treino | **Superior** | Pernas + abdômen | **Superior** | Pernas + abdômen | **Superior** | livre |

- **Superior** = peito, costas, ombro e braço no mesmo treino (~60 min), **3× por semana**, sempre com 48 h de intervalo. Existem duas versões, **A e B**, que **alternam pelo último treino feito** (fiz A → o próximo é B).
- **Pernas + abdômen** (~35 min), **2× por semana**: **A** (coxa da frente) e **B** (parte de trás da coxa e glúteo), também alternando.
- **Faltei:** faço o treino que faltou no próximo dia livre e empurro o resto. Nunca dois superiores seguidos.
- **Jogou bola de manhã num dia de pernas:** a perna desse dia fica leve (só abdômen + panturrilha).
- **Shake logo depois de todo treino** (pode tomar banho antes; até 1 h depois está ok).
- **Flexão diária:** nos dias sem superior e que não sejam véspera de superior, **2 séries de 5 flexões no chão**, descendo em 2 s, 1 min entre as séries, longe da falha. Quando a meta de flexão do treino chegar a 12, passa para 2 × 6.

**Próximos dias previstos:**

| Data | Treino | Obs. |
|---|---|---|
| seg 21/12 | Superior B | o último superior foi o A (17/12). 1ª vez do B |
| ter 22/12 | Pernas B | perna sem treino desde 02/12: decidir se a sessão é leve ou já com os números da seção 8 (eu jogo bola e ando todo dia, a perna não está destreinada) |
| qua 23/12 | Superior A | |
| qui 24/12 e sex 25/12 | livre (Natal) | se der vontade: Pernas A na qui ou Superior B na sex |
| 28/12 a 03/01 | segue a alternância | fim do projeto em 03/01 |

## 5. Fases do projeto

| Fase | Datas | Séries | Sobrar |
|---|---|---|---|
| Volta (leve) | 13/11 a 19/11 | 3, reps no piso da faixa | 4 |
| Acumulação II | 17/11 a 29/11 | 3 | 3 |
| Bloco final | 30/11 a 20/12 | 3, e 4 no primeiro exercício de cada grupo | 2 |
| **Festas (atual)** | **21/12 a 03/01** | **3 em todos** | **3** |

"Sobrar 3" = terminar cada série sentindo que faria mais 3 repetições.

## 6. Regras de progressão

Cada exercício tem uma **escada** de níveis e uma **faixa** de reps (seção 8). A meta é sempre um número exato por série.

1. **Bateu a meta e não foi no limite** → +1 rep por série no próximo treino (exercício de tempo: +5 s).
2. **Foi no limite** (sobrou 0–1) → repete as mesmas reps. Em exercício de tempo, "no limite" = sobrou 3 s ou menos.
3. **Sobrou muito** (5 ou mais) → sobe um nível, com reps no piso da faixa.
4. **Fez o topo da faixa em todas as séries sem estar no limite** → sobe um nível, reps no piso.
5. **Todas as séries abaixo do piso − 2** → desce um nível, reps no piso.
6. **Travou:** 3 treinos seguidos no limite com as mesmas reps → 1 sessão um nível abaixo (topo − 2 reps) e depois volta ao nível de antes. Se fiz as mesmas reps mas **saí do limite**, é progresso, não travamento.
7. **Unilateral:** reps por lado, sempre começando pelo esquerdo.
8. **Peso ou reps?** Primeiro sobem as reps até o topo da faixa. Depois sobe o nível. Em casa, nível quase nunca é peso novo: é descida mais lenta, pausa, unilateral, mochila de 8/12 kg ou uma variação mais difícil.
9. **Volta de pausa** (mais de 2 semanas parado): a 1ª sessão de cada treino é **leve** (mesmo nível, metade das séries arredondando para cima, reps no piso). A 2ª (**reentrada**) repete os últimos números reais, sem +1. Da 3ª em diante, progressão normal.
10. **Academia** só quando o último nível seguro de casa ficar fácil.

## 7. As sessões, com as metas atuais (fase Festas)

**Aquecimentos** (1 min de descanso depois):
- **Superior:** ${AQ.superior}.
- **Pernas:** ${AQ.pernas}.

"↔" = faço um exercício e vou direto para o outro; o descanso vem depois do par.

${sessoesMd}

## 8. Escada de cada exercício e onde estou

O nível em **negrito** é o atual.

| Exercício | Escada (faixa de reps) | Último registro | Próxima meta |
|---|---|---|---|
| Flexão | 0 mãos na mesa · 1 mãos no sofá · **2 no chão** · 3 chão + pausa 2 s embaixo · 4 pés na cadeira · 5 pés na cadeira, descida 3 s + pausa 2 s · 6 pés na cadeira + mochila 8 kg · 7 + mochila 12 kg (6–15) | 10/12: 11/11/11/10, quase na falha | **11 × 3** (repete) |
| Crucifixo no chão 5 kg | **0 descida 3 s** · 1 + pausa 2 s embaixo · 2 "1 e ½" (12–20) | 01/12: 18 × 3, sem falha | **19 × 3** |
| Flexão pausada (Sup B) | chão + pausa 2 s embaixo (6–15) | nunca feita | **8 × 3** (estimativa) |
| Remada serrote 5 kg | **0 serrote** (12–20) · 1 remada invertida na mesa, joelhos dobrados · 2 pernas estendidas · 3 pés na cadeira · 4 + pausa 2 s (6–15) | 10/12: 20 × 4 por braço (topo), quase na falha | **20 × 3** (repete; quando sair sem limite, sobe de nível) |
| Remada curvada com pausa, 2 × 5 kg | **0 halteres/mochila 8 kg, descida 3 s** · 1 + pausa 1 s · 2 mochila 12 kg · 3 + pausa (10–15) | 01/12: 14 × 3 | **15 × 3** (topo; depois mochila de 12 kg) |
| Remada serrote pausada (Sup B) | 5 kg, 2 s parado no topo (12–20) | nunca feita | **15 × 3** por braço (estimativa) |
| Crucifixo inverso 3 kg | **0 3 kg** · 1 3 kg descida 3 s + pausa (12–20) · 2 5 kg · 3 5 kg + pausa (8–15) | 01/10: 16/16 | **15 × 3** (reentrada depois de muito tempo sem fazer) |
| Desenvolvimento sentado 5 kg | **0 descida 3 s** · 1 + pausa 1 s embaixo · 2 Arnold · 3 Arnold + pausa (8–15) | 07/10: 12/12, no limite | **10 × 3** (reentrada depois de muito tempo sem fazer) |
| Elevação lateral | 0 3 kg · 1 3 kg descida 3 s + pausa (15–20) · **2 5 kg** · 3 5 kg descida 3 s · 4 + pausa · 5 unilateral inclinado (8–15) | 01/12: 5 kg, 15/8/7 com 60 s de descanso | **10 × 3, com 90 s** |
| Rosca alternada 5 kg | **0 5 kg** · 1 descida 3 s + pausa · 2 concentrada com pausa 2 s · 3 + descida 3 s (10–15) | 01/12: 14 × 4, sem falha | **15 × 3** (topo; depois descida 3 s + pausa 1 s embaixo) |
| Tríceps francês unilateral sentado 5 kg | 0 testa no chão com as 2 mãos (12–20) · **1 francês unilateral sentado** · 2 unilateral descida 4 s (10–15) · 3 diamante no sofá · 4 diamante no chão (6–15) | 01/12: dir. 10/10/9/8 · esq. 10/10/10/9 | **10 × 3** por braço |
| Rosca martelo 5 kg (Sup B) | **0 5 kg** · 1 descida 3 s · 2 descida 3 s + pausa 1 s no topo · 3 cruzada, descida 3 s (10–15) | nunca feita | **12 × 3** |
| Tríceps coice 5 kg (Sup B) | **0 apoiado no sofá** · 1 + pausa 1 s com o braço esticado · 2 + descida 3 s e pausa 1 s · 3 em pé inclinado, sem apoio (10–15) | nunca feito | **12 × 3** |
| Abdominal supra | 0 sem peso, pausa 2 s · **1 halter 5 kg no peito** · 2 mochila 8 kg · 3 mochila 12 kg (10–20) | 02/12: 16 × 3 sem peso, mãos na orelha | **16 × 3 com o halter de 5 kg no peito** |
| Abdominal reverso | 0 dead bug (8–12) · **1 joelhos a 90°** · 2 pernas quase estendidas · 3 + descida 4 s (10–15) | 02/12: 10 × 3, sentiu um pouco a lombar | **11 × 3**, lombar colada no chão |
| Prancha lateral | 0 joelhos · **1 pés empilhados** · 2 pé de cima elevado (20–40 s) | 02/12: 2 × 30 s por lado, sobrou ~3 s | **30 s por lado** (repete) |
| Búlgaro | 0 afundo com a mão na parede · 1 afundo sem apoio · **2 búlgaro** · 3 + halteres 5 kg · 4 + descida 3 s · 5 + mochila 8 kg (8–15) | 02/12: 10 × 3, sem falha | **11 × 3** por perna |
| Stiff unilateral 5 kg | 0 sem peso · **1 halter 5 kg, mão na parede** · 2 descida 3 s · 3 mochila 8 kg · 4 mochila 12 kg (10–15) | 02/12: 12 × 3, longe da falha | **13 × 3** por perna |
| Agachamento com calcanhar elevado 5 kg | 0 sem peso · **1 halteres 5 kg, descida 3 s** · 2 + pausa 2 s · 3 + mochila 8 kg · 4 + mochila 12 kg (12–20) | 02/12: 15 × 3, sem falha | **16 × 3** |
| Panturrilha unilateral | 0 bilateral · 1 unilateral no livro · 2 + halter 5 kg · **3 + pausa 2 s embaixo** · 4 + mochila 8 kg (10–20) | 02/12: nível 2, 10 × 3, sobrou muito | **12 × 3** por perna (estimativa, nível novo) |
| Elevação pélvica unilateral | 0 bilateral no sofá (12–20) · **1 unilateral no chão, pausa 2 s** (10–15) · 2 costas no sofá · 3 sofá + pausa · 4 + halter 5 kg · 5 + mochila 8 kg (8–15) | 02/10: 10/10 | **11 × 3** por perna |
| Afundo reverso 5 kg | 0 sem peso · **1 halteres 5 kg** · 2 descida 3 s · 3 + mochila 8 kg · 4 + mochila 12 kg (8–15) | 02/10: 10/10, no limite | **10 × 3** por perna |

**Faltam relatos:** do Superior A de 10/12 só veio o bloco 1 (flexão e serrote), e do Superior A de 17/12 não veio nada. Por isso as metas do crucifixo, da curvada, da elevação lateral, da rosca e do francês ainda são as de 01/12.

## 9. Como fazer cada exercício

${fichasMd}

## 10. Dieta: 3.030 kcal · 150 g de proteína por dia

| Hora (dia em casa) | Refeição | Quantidades | ≈ |
|---|---|---|---|
| 08:20 | Café | 2 pães franceses + 2 ovos mexidos (ou 1 xícara rasa de flocão em cuscuz + 2 ovos) | 446 kcal · 21 g P |
| logo depois do treino | **Shake** | 450 ml de leite integral + 65 g de aveia + 1 banana + 30 g de pasta de amendoim + 16 g de açúcar + 20 g de mel + 5 g de creatina | 925 kcal · 31 g P |
| 13:00 | Almoço | 250 g de arroz (≈ 10 colheres de sopa cheias) + 1 concha de feijão + 100 g de proteína (1 filé do tamanho da palma) + 1 xícara de legumes + salada + 1 colher (chá) de azeite | 727 kcal · 46 g P |
| 16:30 | Lanche | 2 pães franceses + 1 colher (sopa) de mel (ou 5 fatias de pão de forma + mel) | 362 kcal · 8 g P |
| 19:30 | Jantar | 2 pegadores de macarrão (ou 250 g de arroz) + 100 g de proteína + molho ou legumes | 580 kcal · 44 g P |
| 21:30 | Ceia | 200 ml de leite + 1 banana + 1 colher (sopa) de aveia | 257 kcal · 9 g P |

- **Horários:** quando o treino ou o dia mudam, as refeições andam junto. O almoço fica ~2 h depois do shake (o shake é grande).
- **Água:** 300 ml ao acordar · 300 a 500 ml no meio de cada intervalo entre refeições · 200 ml antes do treino e 100 ml depois de cada bloco · 300 ml 1 h depois do jantar (até 21:30). Líquidos longe das refeições, para não tirar a fome. Fora de casa, garrafa de 750 ml sempre cheia.
- **Shake:** a próxima subida é **+1 banana** (≈ +90 kcal) ou **+150 ml de leite**. Variações de sabor: chocolate (2 colheres de sopa de Nescau no lugar do açúcar), morango, maçã com canela, capuccino.
- **Domingo:** sem shake (a creatina vai com água ou suco no almoço), horários livres, 2 doces e 1 refeição fora do plano.
- **Trocas:**
  - 2 ovos = 3 fatias de muçarela · ½ lata de atum · 50 g de frango desfiado · 100 g de cottage.
  - 1 banana = 1 maçã · 1 pera · 150 g de mamão · 120 g de manga · 150 g de uva · 150 g de morango + mel.
- **Fora de casa:** prato feito com proteína · shawarma · x-frango · 4 esfihas de carne · 3 fatias de pizza. Lanche portátil: bisnaguinha, banana, Toddynho, atum abre-fácil, amendoim.
- **Se o peso não subir 0,2 a 0,4 kg por semana**, sobe um degrau por vez: +25 g de aveia na ceia (+99 kcal) → +10 g de azeite no almoço (+88) → +1 pão no café (+150). (Os degraus anteriores já entraram no shake.)
- **Suplemento:** só creatina, 5 g por dia, todo dia.
- **Outras regras:** 1 doce por dia (2 no domingo) · castanha-do-pará no máximo 3 por dia · café e cafeína até 17:30 · soneca de 20 min, nunca depois das 16h (ou 80 a 90 min se estiver com dor de cabeça ou muito sono) · pasta de amendoim: na próxima compra, integral lisa, 100% amendoim · **jejum não faz parte do plano**.

## 11. Histórico resumido

| Período | O que aconteceu |
|---|---|
| 28/09 a 07/10 | Começo do projeto: 6 treinos em casa |
| 08/10 a 12/11 | ~5 semanas sem treinar |
| 13/11 a 01/12 | Volta: 6 treinos de peito e costas (alguns com braços). Flexão subiu de 6 para 11, serrote de 12 para 19 |
| 02/12 | Pernas + abdômen: tudo sem falha |
| 03/12 a 09/12 | 7 dias sem treinar |
| 10/12 | Superior A (estreia da divisão atual): flexão 11/11/11/10 e serrote 20 × 4, quase na falha |
| 11/12 a 16/12 | sem relato |
| 17/12 | Superior A + abdômen (sem relato dos números) |
| 18/12 a 20/12 | sem treino |

## 12. Em aberto

- **Pesar:** a balança estragou. Quando voltar, pesar ao acordar, antes de comer. Medir a cintura com fita e remedir peito e ombros.
- **Plano com menos dias por semana** (ex.: 3 dias fixos): combinado se a frequência não se mantiver. Ainda não decidi.
- **Propostas esperando o meu ok:**
  1. Abdominal supra com 5 kg também no Pernas B (prancha lateral ↔ reverso ↔ supra, 3 voltas).
  2. No Superior B, trocar a flexão pausada pela flexão com os pés no sofá (pega mais a parte de cima do peito e a frente do ombro), 8 × 3 (estimativa).
- **Pernas em 22/12:** decidir entre sessão leve ou reentrada (seção 6, regra 9).
`;

fs.writeFileSync(path.join(__dirname, 'plano_completo_cld.md'), md);
console.log('ok: plano_completo_cld.md');
