// Gera o Manual de Treino do Projeto Verão 27 (HTML + PDF).
// Uso: NODE_PATH=$(npm root -g) node manual_treino_cld.js
// Para atualizar: mude as metas em SESSOES (reps/voltas/descansos) e a data em ATUALIZADO; rode de novo.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ATUALIZADO = '29/12/2026';
const DIR = __dirname;

// ---------- fichas técnicas ----------
const EX = {
  flexao: { nome: 'Flexão', onde: 'peito, frente do ombro, tríceps',
    posicao: 'Mãos no chão um pouco mais abertas que os ombros, dedos para a frente. Corpo reto da cabeça ao calcanhar, abdômen e glúteo contraídos.',
    pegada: 'Palma inteira apoiada, peso distribuído na mão toda.',
    execucao: 'Desce em 2 s até o peito ficar a 3 cm do chão, cotovelos a 45° do corpo (nem colados, nem em T). Sobe empurrando o chão para longe.',
    respiracao: 'Inspira descendo, expira subindo.',
    erros: 'Quadril caindo ou empinado; cabeça chegando antes do peito; descer só até a metade; cotovelo aberto em T.' },
  flexao_pausa: { nome: 'Flexão pausada', onde: 'peito, frente do ombro, tríceps',
    posicao: 'Igual à flexão.',
    pegada: 'Igual à flexão.',
    execucao: 'Desce em 2 s, PARA 2 s embaixo com o peito a 3 cm do chão e sobe empurrando o chão.',
    respiracao: 'Inspira descendo, segura o abdômen firme na pausa (sem prender o ar a série toda) e expira subindo.',
    erros: 'Encostar o peito no chão na pausa; deixar o quadril cair durante a pausa.' },
  flexao_sofa: { nome: 'Flexão com as mãos no sofá', onde: 'peito, frente do ombro, tríceps (mais leve que a do chão)',
    posicao: 'Sofá encostado na parede, para não escorregar. Mãos na borda do assento, um pouco mais abertas que os ombros. Corpo reto da cabeça ao calcanhar, abdômen e glúteo contraídos.',
    pegada: 'Palma inteira apoiada na borda do assento.',
    execucao: 'Desce em 2 s até o peito quase encostar na borda, cotovelos a 45° do corpo. Sobe em 1 s empurrando o sofá para longe.',
    respiracao: 'Inspira descendo, expira subindo.',
    erros: 'Quadril caindo; descer só até a metade; sofá solto, que escorrega.' },
  serrote: { nome: 'Remada serrote', onde: 'costas (dorsal), parte de trás do ombro, bíceps',
    posicao: 'Mão e joelho do mesmo lado no sofá, o outro pé no chão um pouco afastado. Costas retas e paralelas ao chão, olhar para o chão. Monte igual dos dois lados.',
    pegada: 'Halter na mão livre, palma virada para o corpo, braço pendurado e esticado.',
    execucao: 'Puxa levando o cotovelo em direção ao quadril, rente ao corpo. Segura 1 s em cima apertando as costas e desce em 3 s até esticar.',
    respiracao: 'Expira puxando, inspira descendo.',
    erros: 'Girar o tronco para levantar o peso; puxar em direção ao peito em vez do quadril; arredondar as costas.' },
  serrote_pausa: { nome: 'Remada serrote pausada', onde: 'costas (dorsal), parte de trás do ombro',
    posicao: 'Igual à remada serrote.',
    pegada: 'Igual à remada serrote.',
    execucao: 'Puxa o cotovelo até o quadril e SEGURA 2 s lá em cima apertando as costas. Desce em 3 s.',
    respiracao: 'Expira puxando, respira curto na pausa, inspira descendo.',
    erros: 'Soltar a pausa antes dos 2 s; girar o tronco.' },
  crucifixo: { nome: 'Crucifixo no chão', onde: 'peito',
    posicao: 'Deitado no chão ou no colchonete, joelhos dobrados, pés no chão.',
    pegada: 'Halteres acima do peito, palmas viradas uma para a outra. Halter no meio da palma e PUNHO RETO (é o que evita dor na mão). Segura firme sem esmagar.',
    execucao: 'Cotovelos levemente dobrados e travados, como quem abraça uma árvore. Abre em arco em 3 s até os tríceps encostarem no chão. Fecha o arco apertando o peito e para sobre o peito, sem bater os halteres.',
    respiracao: 'Inspira abrindo, expira fechando.',
    erros: 'Dobrar o cotovelo em "L" (vira supino); soltar o braço no chão; punho dobrado para trás.' },
  curvada: { nome: 'Remada curvada com pausa', onde: 'meio das costas, dorsal',
    posicao: 'Em pé, pés na largura do quadril, joelhos levemente dobrados. Tronco inclinado uns 45° levando o quadril para trás. Costas retas, olhar 1 m à frente no chão.',
    pegada: 'Um halter em cada mão, palmas viradas para o corpo, braços pendurados.',
    execucao: 'Puxa os cotovelos para trás, COLADOS ao corpo, até os halteres chegarem na barriga. Segura 1 s apertando uma escápula contra a outra. Desce em 3 s.',
    respiracao: 'Expira puxando, inspira descendo.',
    erros: 'Subir o tronco a cada rep; abrir os cotovelos para os lados (o ombro rouba o exercício); arredondar a lombar.' },
  desenvolvimento: { nome: 'Desenvolvimento sentado', onde: 'ombro (frente e lado), tríceps',
    posicao: 'Cadeira com encosto. Bumbum e costas inteiras encostados, pés firmes no chão, abdômen contraído.',
    pegada: 'Halter no meio da palma, punho reto, palmas para a frente. Para subir os halteres: apoie nas coxas e leve um de cada vez até o ombro.',
    execucao: 'Começa com os halteres na altura das orelhas e os cotovelos um pouco à frente do corpo. Empurra em 1 s até quase esticar, sem travar e sem bater os halteres. Desce em 3 s até a orelha.',
    respiracao: 'Inspira descendo, expira empurrando.',
    erros: 'Arquear a lombar; desencostar da cadeira; descer só até a metade.' },
  elev_lateral: { nome: 'Elevação lateral', onde: 'lateral do ombro (a largura)',
    posicao: 'Sentado na ponta da cadeira, costas retas, pés firmes, abdômen firme.',
    pegada: 'Halteres pendurados ao lado do corpo, palmas viradas para você. Segura sem apertar.',
    execucao: 'Cotovelo levemente dobrado e travado. Sobe os braços para os lados LEVANDO OS COTOVELOS até a linha do ombro (braço paralelo ao chão). Desce em 2–3 s.',
    respiracao: 'Expira subindo, inspira descendo.',
    erros: 'Balançar o tronco; subir acima do ombro; encolher o ombro em direção à orelha.' },
  cruc_inverso: { nome: 'Crucifixo inverso', onde: 'parte de trás do ombro, alto das costas',
    posicao: 'Sentado na ponta da cadeira, peito quase encostado nas coxas, costas retas, braços pendurados.',
    pegada: 'Palmas viradas uma para a outra, cotovelos levemente dobrados e travados.',
    execucao: 'Abre os braços para os lados em arco até a altura dos ombros, pensando em "levar as mãos para longe". Segura 1 s e desce em 2 s.',
    respiracao: 'Expira abrindo, inspira voltando.',
    erros: 'Levantar o tronco junto; dobrar o cotovelo (vira remada); encolher os ombros.' },
  rosca_alt: { nome: 'Rosca alternada', onde: 'bíceps',
    posicao: 'Em pé, pés na largura do quadril, joelhos soltos, costas retas, cotovelos colados nas costelas.',
    pegada: 'Começa com a palma virada para o corpo e gira a palma para cima enquanto sobe.',
    execucao: 'Um braço de cada vez: sobe até o antebraço ficar quase em pé, aperta 1 s, desce em 2–3 s. Depois o outro braço.',
    respiracao: 'Expira subindo, inspira descendo.',
    erros: 'Balançar o tronco; cotovelo indo para a frente; descer rápido.' },
  rosca_martelo: { nome: 'Rosca martelo', onde: 'bíceps e antebraço (espessura do braço)',
    posicao: 'Igual à rosca alternada, cotovelos colados.',
    pegada: 'Palmas viradas para o corpo o tempo todo, como quem segura um martelo. Não gira o punho.',
    execucao: 'Um braço de cada vez: sobe até o antebraço ficar quase em pé, desce em 2 s.',
    respiracao: 'Expira subindo, inspira descendo.',
    erros: 'Balançar; girar a palma; soltar o cotovelo do corpo.' },
  frances: { nome: 'Tríceps francês unilateral sentado', onde: 'tríceps (parte de cima e de trás do braço)',
    posicao: 'Cadeira com encosto, costas inteiras encostadas, pés firmes, abdômen contraído.',
    pegada: 'Halter no meio da mão, braço esticado para cima com o bíceps perto da orelha. A outra mão segura o cotovelo para ele não abrir.',
    execucao: 'Só o cotovelo dobra: desce o halter atrás da cabeça em 3 s até alongar atrás do braço e estica de volta até o braço ficar reto.',
    respiracao: 'Inspira descendo, expira esticando.',
    erros: 'O tronco entortar para o lado; o cotovelo abrir para fora; arquear a lombar.' },
  coice: { nome: 'Tríceps coice', onde: 'tríceps',
    posicao: 'Mão e joelho do mesmo lado no sofá, o outro pé no chão. Costas retas e paralelas ao chão.',
    pegada: 'Halter na mão livre, palma virada para o corpo. Braço colado ao lado do tronco, cotovelo apontando para trás, na altura das costas.',
    execucao: 'Estica o antebraço para trás até o braço ficar reto, segura 1 s e volta em 2 s. Só o antebraço se mexe.',
    respiracao: 'Expira esticando, inspira voltando.',
    erros: 'Deixar o cotovelo cair; balançar o braço para dar impulso; arredondar as costas.' },
  bulgaro: { nome: 'Agachamento búlgaro', onde: 'coxa da frente e glúteo da perna da frente',
    posicao: 'Cadeira encostada na parede (para não escorregar). De costas para ela, peito do pé de trás apoiado no assento (cadarço para baixo). Pé da frente a ~1 passo largo da cadeira, pés na largura do quadril (não em linha, como numa corda bamba). Teste: lá embaixo, a canela da frente fica quase em pé. Tronco levemente inclinado à frente, peito aberto, olhar à frente, abdômen firme. "Esq." = perna esquerda na frente.',
    pegada: 'Sem peso: mãos na cintura. Se desequilibrar, uma mão na parede.',
    execucao: 'Desce em 2 s levando o joelho de trás em direção ao chão até quase tocar (2–3 cm). Sobe em 1 s empurrando o chão pelo calcanhar da frente. O peso fica na perna da frente; a de trás só apoia.',
    respiracao: 'Inspira descendo, expira subindo.',
    erros: 'Joelho da frente entrando para dentro; peso na ponta do pé (calcanhar da frente sai do chão); pé da frente muito perto da cadeira; empurrar com a perna de trás.' },
  agach_calc: { nome: 'Agachamento com calcanhar elevado', onde: 'coxa da frente (principalmente perto do joelho)',
    posicao: 'Livro grosso fechado no chão. Calcanhares em cima dele, ponta dos pés no chão, pés na largura do quadril e pontas um pouco para fora. Tronco em pé, peito aberto, olhar à frente, abdômen firme.',
    pegada: 'Um halter de 5 kg em cada mão, braços pendurados ao lado do corpo.',
    execucao: 'Desce em 3 s até as coxas ficarem paralelas ao chão, com o tronco em pé e o joelho indo à frente na direção dos dedos do pé. Sobe em 1 s, sem travar o joelho lá em cima.',
    respiracao: 'Inspira descendo, expira subindo.',
    erros: 'Inclinar o tronco para a frente; tirar o calcanhar do livro; joelhos entrando para dentro; descer pouco.' },
  panturrilha: { nome: 'Panturrilha unilateral', onde: 'panturrilha',
    posicao: 'Livro grosso no chão, num piso sem tapete, perto da parede. Só a parte da frente do pé de trabalho na borda do livro, calcanhar no ar. A outra perna dobrada para trás, sem tocar o chão. Joelho de trabalho esticado, sem forçar.',
    pegada: 'Halter de 5 kg na mão do mesmo lado da perna que trabalha; a outra mão na parede só para equilíbrio. Troca o halter de mão ao trocar de perna.',
    execucao: 'Desce em 2 s até o calcanhar ficar bem abaixo da borda e segura 2 s embaixo. Sobe em 1 s o mais alto possível e segura 1 s em cima.',
    respiracao: 'Expira subindo, inspira descendo.',
    erros: 'Quicar embaixo; fazer pela metade; dobrar o joelho para ajudar; puxar o corpo com a mão da parede.' },
  stiff: { nome: 'Stiff unilateral', onde: 'parte de trás da coxa e glúteo',
    posicao: 'De lado para a parede, em pé só na perna que trabalha, com a mão do mesmo lado na parede (esq.: pé esquerdo no chão, mão esquerda na parede). Joelho de apoio levemente dobrado e fixo nesse ângulo. Coluna reta da cabeça ao quadril, ombros para trás.',
    pegada: 'Halter de 5 kg na outra mão (esq.: halter na mão direita), braço pendurado.',
    execucao: 'Desce em 2 s levando o quadril para trás, como uma dobradiça: o tronco inclina, a perna livre vai para trás em linha com o tronco e o halter desce rente à perna de apoio, até alongar atrás da coxa. Sobe em 1 s apertando o glúteo e levando o quadril para a frente. Os dois lados do quadril ficam virados para o chão, sem abrir.',
    respiracao: 'Inspira descendo, expira subindo.',
    erros: 'Arredondar as costas para descer mais; abrir ou girar o quadril; dobrar demais o joelho (vira agachamento); halter longe da perna.' },
  pelvica: { nome: 'Elevação pélvica unilateral no chão', onde: 'glúteo',
    posicao: 'Deitado de costas, braços abertos no chão. O pé da perna que trabalha fica perto do bumbum, a outra perna esticada no ar.',
    pegada: 'Sem peso.',
    execucao: 'Empurra o chão com o calcanhar e sobe o quadril até alinhar joelho, quadril e ombro. Aperta o glúteo 2 s em cima e desce devagar até o bumbum quase tocar o chão.',
    respiracao: 'Expira subindo, inspira descendo.',
    erros: 'Arquear a lombar; pé longe do bumbum (sobrecarrega a parte de trás da coxa); descer rápido.' },
  afundo: { nome: 'Afundo reverso', onde: 'coxa e glúteo',
    posicao: 'Em pé, pés na largura do quadril.',
    pegada: 'Halteres de 5 kg ao lado do corpo.',
    execucao: 'Dá um passo grande para trás e desce até o joelho de trás quase tocar o chão, peso no calcanhar da frente. Volta empurrando o chão com a perna da frente.',
    respiracao: 'Inspira descendo, expira voltando.',
    erros: 'Passo curto; joelho da frente indo para dentro; tronco caindo para a frente.' },
  abd_supra: { nome: 'Abdominal supra', onde: 'abdômen (parte de cima)',
    posicao: 'Deitado, joelhos dobrados, pés no chão na largura do quadril. Queixo um pouco recolhido (um punho de distância do peito).',
    pegada: 'Halter de 5 kg abraçado no peito, braços cruzados sobre ele (não é mão na orelha: com o halter fica mais pesado).',
    execucao: 'Sobe em 1 s enrolando a coluna e tirando as escápulas do chão; a lombar continua no chão. Segura 1 s em cima apertando o abdômen e desce em 2 s.',
    respiracao: 'Expira subindo (solta todo o ar), inspira descendo.',
    erros: 'Puxar o pescoço; subir o tronco inteiro (vira flexão de quadril); pés saindo do chão; jogar o tronco.' },
  abd_reverso: { nome: 'Abdominal reverso', onde: 'abdômen (parte de baixo)',
    posicao: 'Deitado, mãos espalmadas no chão ao lado do quadril. Joelhos dobrados a 90° no ar: coxas em pé, canelas paralelas ao chão.',
    pegada: 'Mãos espalmadas no chão só para estabilizar, sem empurrar.',
    execucao: 'Sobe em 1 s enrolando o quadril: tira o bumbum do chão e leva os joelhos em direção ao peito. Desce em 2 s até o bumbum voltar ao chão, sem deixar as pernas caírem. A lombar fica colada no chão o tempo todo (umbigo puxado para o chão); se ela descolar, desce só até onde ela continua colada.',
    respiracao: 'Expira subindo, inspira descendo.',
    erros: 'Balançar as pernas para dar impulso; bater o quadril no chão; empurrar o chão com as mãos; deixar a lombar arquear na descida (é quando ela incomoda).' },
  prancha_lat: { nome: 'Prancha lateral', onde: 'lateral do abdômen (oblíquos)',
    posicao: 'Deitado de lado, apoio no cotovelo (exatamente embaixo do ombro), pés empilhados.',
    pegada: 'A mão de cima na cintura.',
    execucao: 'Sobe o quadril até o corpo ficar reto da cabeça aos pés e segura o tempo pedido.',
    respiracao: 'Normal e contínua, sem prender o ar.',
    erros: 'Quadril caindo; girar o tronco para a frente; cotovelo longe do ombro.' },
};

// ---------- sessões (metas atuais) ----------
// bloco: { voltas, itens:[{ex, reps (número, texto ou array por volta), carga, lados, entreLados}], descanso, final }
const SESSOES = [
  { id: 'supA', nome: 'Superior A', dur: '~60 min', aq: 'superior', blocos: [
    { voltas: 3, descanso: '90 s', final: '2 min', itens: [
      { ex: 'flexao', reps: 11 },
      { ex: 'serrote', reps: 20, carga: '5 kg', lados: true, entreLados: '—' } ] },
    { voltas: 3, descanso: '90 s', final: '2 min', itens: [
      { ex: 'crucifixo', reps: 19, carga: '5 kg' },
      { ex: 'curvada', reps: 15, carga: '2 × 5 kg' } ] },
    { voltas: 3, descanso: '90 s', final: '90 s', itens: [ { ex: 'elev_lateral', reps: 10, carga: '5 kg' } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'rosca_alt', reps: '15 cada braço', carga: '5 kg' },
      { ex: 'frances', reps: 10, carga: '5 kg', lados: true, entreLados: '—' } ] },
  ] },
  { id: 'supB', nome: 'Superior B', dur: '~60 min', aq: 'superior', blocos: [
    { voltas: 3, descanso: '90 s', final: '2 min', itens: [ { ex: 'desenvolvimento', reps: 10, carga: '5 kg' } ] },
    { voltas: 3, descanso: '90 s', final: '2 min', itens: [
      { ex: 'flexao_pausa', reps: 8 },
      { ex: 'serrote_pausa', reps: 15, carga: '5 kg', lados: true, entreLados: '—' } ] },
    { voltas: 3, descanso: '60 s', final: '90 s', itens: [ { ex: 'cruc_inverso', reps: 15, carga: '3 kg' } ] },
    { voltas: 3, descanso: '90 s', final: '90 s', itens: [ { ex: 'elev_lateral', reps: 10, carga: '5 kg' } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'rosca_martelo', reps: '12 cada braço', carga: '5 kg' },
      { ex: 'coice', reps: 12, carga: '5 kg', lados: true, entreLados: '—' } ] },
  ] },
  { id: 'perA', nome: 'Pernas A', dur: '~35 min', aq: 'pernas', blocos: [
    { voltas: 3, descanso: '90 s', final: '2 min', itens: [ { ex: 'bulgaro', reps: 11, lados: true, entreLados: '30 s' } ] },
    { voltas: 3, descanso: '75 s', final: '90 s', itens: [ { ex: 'agach_calc', reps: 16, carga: '5 kg' } ] },
    { voltas: 3, descanso: '60 s', final: '90 s', itens: [ { ex: 'panturrilha', reps: 12, carga: '5 kg · pausa 2 s embaixo', lados: true, entreLados: '—' } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'abd_supra', reps: 16, carga: '5 kg' },
      { ex: 'abd_reverso', reps: 11 } ] },
  ] },
  { id: 'perB', nome: 'Pernas B', dur: '~35 min', aq: 'pernas', blocos: [
    { voltas: 3, descanso: '75 s', final: '90 s', itens: [ { ex: 'stiff', reps: 13, carga: '5 kg', lados: true, entreLados: '30 s' } ] },
    { voltas: 3, descanso: '75 s', final: '90 s', itens: [ { ex: 'pelvica', reps: 11, lados: true, entreLados: '20 s' } ] },
    { voltas: 3, descanso: '90 s', final: '90 s', itens: [ { ex: 'afundo', reps: 10, carga: '5 kg', lados: true, entreLados: '—' } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'prancha_lat', reps: '30 s', lados: true, entreLados: '—' },
      { ex: 'abd_reverso', reps: 11 } ] },
  ] },
];

// ---------- semana de transição (temporária: sai do manual quando acabar) ----------
const TRANSICAO = { titulo: 'Semana de transição (02/12 a 04/12)', nota: 'Semana de transição (02/12 a 04/12), só esta semana. A divisão nova (seção 1) começa na segunda 07/12 com o Superior A.', sessoes: [
  { id: 'tr1', nome: 'qua 02/12 · Pernas + abdômen (misto) · feito', dur: '~35 min', aq: 'pernas', blocos: [
    { voltas: 3, descanso: '90 s', final: '2 min', itens: [ { ex: 'bulgaro', reps: 10, lados: true, entreLados: '30 s' } ] },
    { voltas: 3, descanso: '75 s', final: '90 s', itens: [ { ex: 'stiff', reps: 12, carga: '5 kg', lados: true, entreLados: '30 s' } ] },
    { voltas: 3, descanso: '75 s', final: '90 s', itens: [ { ex: 'agach_calc', reps: 15, carga: '5 kg' } ] },
    { voltas: 3, descanso: '60 s', final: '90 s', itens: [ { ex: 'panturrilha', reps: 10, carga: '5 kg', lados: true, entreLados: '—' } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'abd_supra', reps: 16, carga: '5 kg' },
      { ex: 'abd_reverso', reps: 10 } ] },
    { voltas: 2, descanso: '60 s', final: 'fim (extra, pedido dele)', itens: [ { ex: 'prancha_lat', reps: '30 s', lados: true, entreLados: '30 s' } ] },
  ] },
  { id: 'tr2', nome: 'qui 03/12 · Peito e costas + elevação lateral', dur: '~45 min', aq: 'superior', blocos: [
    { voltas: 4, descanso: '90 s', final: '2 min', itens: [
      { ex: 'flexao', reps: [11, 11, 11, 10] },
      { ex: 'serrote', reps: 20, carga: '5 kg', lados: true, entreLados: '—' } ] },
    { voltas: 3, descanso: '90 s', final: '2 min', itens: [
      { ex: 'crucifixo', reps: 19, carga: '5 kg' },
      { ex: 'curvada', reps: 15, carga: '2 × 5 kg' } ] },
    { voltas: 3, descanso: '90 s', final: 'fim → shake', itens: [ { ex: 'elev_lateral', reps: 10, carga: '5 kg' } ] },
  ] },
  { id: 'tr3', nome: 'sex 04/12 · Ombro e braços', dur: '~50 min', aq: 'superior', blocos: [
    { voltas: 4, descanso: '90 s', final: '2 min', itens: [ { ex: 'desenvolvimento', reps: 10, carga: '5 kg' } ] },
    { voltas: 3, descanso: '60 s', final: '90 s', itens: [ { ex: 'cruc_inverso', reps: 15, carga: '3 kg' } ] },
    { voltas: 4, descanso: '60 s', final: '90 s', itens: [
      { ex: 'rosca_alt', reps: '15 cada braço', carga: '5 kg' },
      { ex: 'frances', reps: 10, carga: '5 kg', lados: true, entreLados: '—' } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'rosca_martelo', reps: '12 cada braço', carga: '5 kg' },
      { ex: 'coice', reps: 12, carga: '5 kg', lados: true, entreLados: '—' } ] },
  ] },
] };

const AQ = {
  abdomen: '30 polichinelos · 10 abdominais supra sem peso, devagar',
  superior: '30 polichinelos · 10 círculos de braço para a frente e 10 para trás · 10 flexões com as mãos na mesa · 5 remadas leves com cada braço',
  pernas: '30 polichinelos · 10 agachamentos sem peso · 10 balanços de perna para cada lado · 5 búlgaros por perna com a mão na parede',
};

// ---------- montagem ----------
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const repsDa = (it, v) => Array.isArray(it.reps) ? it.reps[v] : it.reps;
const nomeEx = it => EX[it.ex].nome + (it.carga ? ` (${it.carga})` : '');
const lado = (it) => it.lados ? (EX[it.ex].nome.match(/Panturrilha|Stiff|búlgaro|Afundo|pélvica|Prancha/i) ? ['esq.', 'dir.'] : ['esq.', 'dir.']) : null;

function sequencia(S) {
  const rows = []; let n = 0;
  rows.push(['—', `Aquecimento: ${AQ[S.aq]}`, '—', '1 min']);
  S.blocos.forEach((B, bi) => {
    for (let v = 0; v < B.voltas; v++) {
      B.itens.forEach((it, ii) => {
        const ultimoItem = ii === B.itens.length - 1;
        const depoisVolta = v === B.voltas - 1 ? B.final : B.descanso;
        const reps = repsDa(it, v);
        if (it.lados) {
          ['esq.', 'dir.'].forEach((ld, li) => {
            const ult = li === 1;
            const dep = ult ? (ultimoItem ? depoisVolta : '—') : (it.entreLados || '—');
            rows.push([++n, `${EX[it.ex].nome} ${ld}${it.carga ? ` (${it.carga})` : ''}`, reps, dep]);
          });
        } else {
          rows.push([++n, nomeEx(it), reps, ultimoItem ? depoisVolta : '—']);
        }
      });
    }
  });
  return rows;
}

function resumo(S) {
  return S.blocos.map(B => {
    const ex = B.itens.map(it => nomeEx(it)).join(' ↔ ');
    const sr = B.itens.map(it => {
      const r = Array.isArray(it.reps) ? it.reps.join(', ') : it.reps;
      return `${B.voltas} × ${r}${it.lados && typeof it.reps === 'number' ? ' por lado' : ''}`;
    }).join(' ↔ ');
    return [ex, sr, B.descanso];
  });
}

const tabela = (head, rows, cls) => `<table class="${cls || ''}"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const blocoSessao = (S, titulo) => `<div class="sessao"><h2>${titulo}</h2>
<h3>Resumo</h3>${tabela(['Exercício', 'Séries × repetições', 'Descanso'], resumo(S))}
<h3>Sequência exata</h3>${tabela(['#', 'Exercício', 'Reps', 'Depois'], sequencia(S), 'seq')}</div>`;
const temTransicao = false; // semana de transição encerrada (10/12); os dados ficam acima só como histórico
// ---------- sessões avulsas (fora da divisão; saem do manual quando passarem) ----------
const AVULSA = { nota: 'Sessão fora da divisão, feita no lugar de um treino. Sai do manual quando passar.', sessoes: [
  { id: 'av1', nome: 'sex 11/12 · Só abdômen + flexão diária (no lugar do Pernas B)', dur: '~15 min', aq: 'abdomen', blocos: [
    { voltas: 2, descanso: '60 s', final: '60 s', itens: [ { ex: 'flexao', reps: 5 } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'abd_supra', reps: 16, carga: '5 kg' },
      { ex: 'abd_reverso', reps: 11 },
      { ex: 'prancha_lat', reps: '30 s', lados: true, entreLados: '—' } ] },
  ] },
] };
// 17/12: Superior A + abdômen no fim (pedido dele). A avulsa de 11/12 fica só no histórico do git.
const supA = SESSOES.find(x => x.id === 'supA');
AVULSA.sessoes = [
  { id: 'av2', nome: 'qui 17/12 · Superior A + abdômen', dur: '~67 min', aq: 'superior', blocos: [
    ...supA.blocos.slice(0, -1),
    { ...supA.blocos[supA.blocos.length - 1], final: '60 s' },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'abd_supra', reps: 16, carga: '5 kg' },
      { ex: 'abd_reverso', reps: 11 } ] },
  ] },
];
// 29/12: Superior A no modo pump (antes do Ano Novo na praia). As avulsas de 11/12 e 17/12 ficam só no histórico do git.
AVULSA.nota = 'Sessões avulsas da semana do Ano Novo. 29/12, modo pump: começa pelo serrote, descansos mais curtos, circuito no fim; nas 2 primeiras séries de cada exercício sobra 3, na última vai até sobrar 1. 30/12: sem perna e sem o que treinou no dia 29. Saem do manual quando passarem.';
AVULSA.sessoes = [
  { id: 'av3', nome: 'ter 29/12 · Superior A modo pump', dur: '~50 min', aq: 'superior', blocos: [
    { voltas: 3, descanso: '60 s', final: '90 s', itens: [
      { ex: 'serrote', reps: 20, carga: '5 kg', lados: true, entreLados: '—' },
      { ex: 'flexao', reps: 11 } ] },
    { voltas: 3, descanso: '60 s', final: '90 s', itens: [
      { ex: 'crucifixo', reps: 19, carga: '5 kg' },
      { ex: 'curvada', reps: 15, carga: '2 × 5 kg' } ] },
    { voltas: 3, descanso: '60 s', final: '60 s', itens: [ { ex: 'elev_lateral', reps: 10, carga: '5 kg' } ] },
    { voltas: 3, descanso: '45 s', final: '60 s', itens: [
      { ex: 'rosca_alt', reps: '15 cada braço', carga: '5 kg' },
      { ex: 'frances', reps: 10, carga: '5 kg', lados: true, entreLados: '—' } ] },
    { voltas: 2, descanso: '30 s', final: 'fim → shake', itens: [
      { ex: 'rosca_alt', reps: '12 cada braço', carga: '5 kg' },
      { ex: 'elev_lateral', reps: 15, carga: '3 kg' },
      { ex: 'flexao_sofa', reps: 12 } ] },
  ] },
  { id: 'av4', nome: 'qua 30/12 · Abdômen + crucifixo inverso (sem perna)', dur: '~20 min', aq: 'abdomen', blocos: [
    { voltas: 3, descanso: '60 s', final: '60 s', itens: [ { ex: 'cruc_inverso', reps: 15, carga: '3 kg' } ] },
    { voltas: 3, descanso: '60 s', final: 'fim → shake', itens: [
      { ex: 'abd_supra', reps: 16, carga: '5 kg' },
      { ex: 'abd_reverso', reps: 11 },
      { ex: 'prancha_lat', reps: '30 s', lados: true, entreLados: '—' } ] },
  ] },
];
const temAvulsa = AVULSA.sessoes.length > 0;
const nFichas = 4 + SESSOES.length + (temTransicao ? 1 : 0) + (temAvulsa ? 1 : 0);

const usados = []; [...SESSOES, ...(temTransicao ? TRANSICAO.sessoes : []), ...(temAvulsa ? AVULSA.sessoes : [])].forEach(S => S.blocos.forEach(B => B.itens.forEach(it => { if (!usados.includes(it.ex)) usados.push(it.ex); })));

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Manual de Treino · Verão 27</title>
<style>
@page { size: A4; margin: 14mm 12mm; }
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 10.5pt; color: #1b1b1b; line-height: 1.38; }
h1 { font-size: 20pt; margin: 0 0 2mm; color: #0d47a1; }
h2 { font-size: 14pt; color: #0d47a1; border-bottom: 2px solid #0d47a1; padding-bottom: 1mm; margin: 6mm 0 3mm; }
h3 { font-size: 11.5pt; margin: 4mm 0 1.5mm; color: #222; }
.sub { color: #555; margin-bottom: 4mm; }
table { width: 100%; border-collapse: collapse; margin: 2mm 0 4mm; page-break-inside: auto; }
tr { page-break-inside: avoid; }
th, td { border: 1px solid #c9d3e3; padding: 1.4mm 2mm; text-align: left; vertical-align: top; }
th { background: #e8eef9; font-weight: bold; }
table.seq td:first-child, table.seq th:first-child { width: 8mm; text-align: center; }
table.seq td:nth-child(3), table.seq th:nth-child(3) { width: 26mm; text-align: center; }
table.seq td:nth-child(4), table.seq th:nth-child(4) { width: 30mm; text-align: center; }
.card { border: 1px solid #c9d3e3; border-radius: 2mm; padding: 2.5mm 3mm; margin: 0 0 3mm; page-break-inside: avoid; }
.card h3 { margin-top: 0; color: #0d47a1; }
.card p { margin: 0.8mm 0; }
.k { font-weight: bold; }
.sessao { page-break-before: always; }
ul { margin: 1mm 0 2mm 5mm; padding: 0; }
li { margin: 0.6mm 0; }
.nota { background: #fff8e1; border-left: 3px solid #f9a825; padding: 2mm 3mm; margin: 2mm 0; }
</style></head><body>
<h1>Manual de Treino · Projeto Verão 27</h1>
<div class="sub">Lucas · treino em casa · atualizado em ${ATUALIZADO}. As metas mudam conforme a progressão; este documento é atualizado junto.</div>

<h2>1. Como funciona a semana</h2>
${tabela(['Semana', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb/Dom'], [
  ['Ímpar (07/12, 21/12…)', 'Superior A', 'Pernas A', 'Superior B', 'Pernas B', 'Superior A', 'livre'],
  ['Par (14/12, 28/12…)', 'Superior B', 'Pernas A', 'Superior A', 'Pernas B', 'Superior B', 'livre']])}
<ul>
<li><span class="k">Sobrar 3 (fase Festas, 21/12 a 03/01):</span> termine cada série sentindo que faria mais 3 repetições. Todos os exercícios com 3 séries.</li>
<li><span class="k">↔ (par):</span> faz um exercício e vai direto para o outro; o descanso vem depois do par.</li>
<li><span class="k">Unilateral:</span> começa sempre pelo lado esquerdo.</li>
<li><span class="k">Respiração (regra geral):</span> solta o ar no esforço, puxa o ar na volta. Nunca prende a série inteira.</li>
<li><span class="k">Faltou um dia:</span> faz o treino que faltou no próximo dia livre e empurra o resto. Nunca dois superiores seguidos.</li>
<li><span class="k">Shake:</span> logo depois de todo treino.</li>
</ul>

<h2>2. Progressão</h2>
<ul>
<li>Bateu a meta sem ir no limite → <span class="k">+1 repetição por série</span> no próximo treino.</li>
<li>Foi no limite (sobrou 0–1) → <span class="k">repete</span> as mesmas repetições.</li>
<li>Sobrou muito (5 ou mais) → <span class="k">sobe o nível</span> do exercício.</li>
<li>Fez o <span class="k">topo da faixa</span> em todas as séries → o exercício <span class="k">sobe de nível</span> (descida mais lenta, pausa, mochila…).</li>
<li>Academia: só quando o nível mais difícil que dá para fazer em casa ficar fácil.</li>
</ul>

<h2>3. Aquecimentos</h2>
<ul><li><span class="k">Superior:</span> ${esc(AQ.superior)} · 1 min de descanso.</li>
<li><span class="k">Pernas:</span> ${esc(AQ.pernas)} · 1 min de descanso.</li></ul>

${SESSOES.map((S, i) => blocoSessao(S, `${4 + i}. ${esc(S.nome)} (${esc(S.dur)})`)).join('')}

${temTransicao ? TRANSICAO.sessoes.map((S, i) => blocoSessao(S, `${4 + SESSOES.length}.${i + 1} Transição · ${esc(S.nome)} (${esc(S.dur)})`)
  .replace('</h2>', `</h2><div class="nota">${esc(TRANSICAO.nota)}</div>`)).join('') : ''}

${temAvulsa ? AVULSA.sessoes.map((S, i) => blocoSessao(S, `${4 + SESSOES.length + (temTransicao ? 1 : 0)}.${i + 1} Avulsa · ${esc(S.nome)} (${esc(S.dur)})`)
  .replace('</h2>', `</h2><div class="nota">${esc(AVULSA.nota)}</div>`)).join('') : ''}

<div class="sessao"><h2>${nFichas}. Como fazer cada exercício</h2>
<div class="nota">Cada ficha: posição · pegada · execução · respiração · erros comuns · onde sente.</div>
${usados.map(k => { const e = EX[k]; return `<div class="card"><h3>${esc(e.nome)}</h3>
<p><span class="k">Posição:</span> ${esc(e.posicao)}</p>
<p><span class="k">Pegada:</span> ${esc(e.pegada)}</p>
<p><span class="k">Execução:</span> ${esc(e.execucao)}</p>
<p><span class="k">Respiração:</span> ${esc(e.respiracao)}</p>
<p><span class="k">Erros comuns:</span> ${esc(e.erros)}</p>
<p><span class="k">Onde sente:</span> ${esc(e.onde)}</p></div>`; }).join('')}</div>
</body></html>`;

module.exports = { EX, SESSOES, AQ, sequencia, resumo, ATUALIZADO };

if (require.main === module) {
fs.writeFileSync(path.join(DIR, 'manual_treino_cld.html'), html);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  await p.pdf({ path: path.join(DIR, 'manual_treino_cld.pdf'), format: 'A4', printBackground: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:8pt;width:100%;text-align:center;color:#777">Verão 27 · Manual de Treino · página <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
    margin: { top: '14mm', bottom: '16mm', left: '12mm', right: '12mm' } });
  await b.close();
  console.log('ok: manual_treino_cld.html + manual_treino_cld.pdf');
})();
}
