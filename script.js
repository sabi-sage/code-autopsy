'use strict';

/* =========================================================
   L'Autopsie du Code / Code Autopsy
   ========================================================= */

const $ = (id) => document.getElementById(id);
const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ---------- Stockage (tolérant aux erreurs, ex. mode privé) ---------- */
const store = {
  get(k, d) {
    try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; }
  },
  set(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) { /* ignore */ } }
};

/* =========================================================
   I18N
   ========================================================= */
const I18N = {
  fr: {
    langBtn: '🌐 EN',
    title: "L'AUTOPSIE DU CODE",
    subtitle: 'Laboratoire du Professeur Frankenstein',
    tabLab: "🔬 Le Laboratoire d'Autopsie",
    tabGames: '🕹️ Les Mini-Jeux du Labo',
    examples: 'Exemples rapides :',
    exCursed: '🧟 Code maudit',
    exLate: '😅 Excuse de retard',
    exAlien: "👽 Message d'un alien",
    placeholder: "Collez ici du code, une excuse bidon ou n'importe quel texte...",
    run: "☣️ Lancer l'Autopsie",
    scanning: '⏳ Autopsie en cours...',
    empty: 'Le cadavre est vide ! Collez du texte ou choisissez un exemple.',
    reportTitle: "📋 RAPPORT D'AUTOPSIE",
    signedBy: 'Signé : Pr. Frankenstein',
    subject: 'Sujet :',
    survival: 'Score de Survie',
    diagnosis: '🩺 Diagnostic',
    cause: '⚰️ Cause du décès',
    prescriptions: '💊 Prescriptions loufoques',
    copy: '📋 Copier le rapport',
    copied: '✅ Copié !',
    copyFail: '❌ Copie impossible',
    globalScore: 'Score global',
    bestBugs: 'Record Bugs',
    bestQuiz: 'Record Savant',
    reset: 'Réinitialiser',
    g1Title: '☢️ Chasse aux Bugs Radioactifs',
    g1Desc: "Clique sur les bugs avant qu'ils ne disparaissent ! 20 secondes.",
    g2Title: '🧪 Défi du Savant Fou',
    g2Desc: 'Vrai terme informatique ou invention du docteur ?',
    start: '▶ Démarrer',
    replay: '🔁 Rejouer',
    real: '✅ Vrai terme',
    fake: '🧬 Invention du Docteur',
    bugEnd: (s, best) => `Partie terminée ! Score : ${s}${best ? ' 🏆 Nouveau record !' : ''}`,
    quizEnd: (s, ok, n, best) => `Terminé ! Score : ${s} (${ok}/${n} bonnes réponses)${best ? ' 🏆 Nouveau record !' : ''}`,
    right: (d, bonus) => `✅ Exact ! ${d}${bonus ? ' ⚡ Bonus rapidité +5' : ''}`,
    wrong: (d) => `❌ Raté ! ${d}`,
    timeout: (d) => `⏰ Temps écoulé ! ${d}`,
    realTag: 'Vrai terme.',
    fakeTag: 'Invention du docteur.',
    footer: "Aucun développeur n'a été blessé durant cette autopsie.",
    exPython: '🐍 Python bugué',
    pyMode: '🐍 Mode Python : trouver les erreurs de mon code',
    pyHint: "Analyse locale par heuristiques : ce n'est pas un vrai interpréteur Python.",
    errorsTitle: '🐞 Erreurs Python détectées',
    errorsTitleCode: '🐞 Problèmes détectés dans le code',
    codeAuto: '💻 Code détecté : vérification de syntaxe automatique activée.',
    pyOk: '✅ Aucune erreur détectée : ton code est correct !',
    verdictOk: '✅ CODE CORRECT ! Le patient est en parfaite santé.',
    verdictWarn: (w) => `✅ CODE CORRECT, avec ${w} alerte${w > 1 ? 's' : ''} à surveiller`,
    verdictKo: (e) => `❌ CODE INCORRECT : ${e} erreur${e > 1 ? 's' : ''} trouvée${e > 1 ? 's' : ''}`,
    verdictLine: 'Verdict',
    clearAll: '🧹 Tout effacer',
    volTip: 'Volume général',
    musicVolTip: 'Volume de la mélodie (les effets sonores restent actifs)',
    melodyOff: '🔇 Mélodie à 0',
    melodyOn: '🎼 Remettre la mélodie',
    pyAuto: '🐍 Code Python détecté : vérification automatique activée.',
    tableTitle: "⚰️ Table d'autopsie : le fantôme écrit ce que ton code affiche",
    tableEmpty: "Lance l'autopsie : si ton code est correct, le fantôme l'exécute et écrit ici sa sortie.",
    tableStatus: {
      idle: '',
      loading: "⏳ Le fantôme réveille Python... (la première fois, quelques secondes et une connexion internet)",
      running: '🔮 Le fantôme exécute ton code...',
      output: '✅ Code correct ! Voici ce que ton programme affiche :',
      noOutput: "✅ Code correct, mais il n'affiche rien. Ajoute un print() (ou console.log()) pour voir un résultat.",
      refused: "❌ Code incorrect : le fantôme refuse de l'exécuter. Corrige les erreurs du rapport.",
      notCode: "📜 Ce n'est pas du code : rien à exécuter.",
      unsupported: "🔒 Le fantôme sait exécuter Python et JavaScript seulement.",
      runtimeError: "💥 Le code se lit bien mais plante à l'exécution :",
      timeout: "⏱️ Le programme tourne depuis plus de 5 s (boucle infinie ?) : le fantôme l'a arrêté.",
      offline: '🌐 Impossible de charger Python : vérifie ta connexion internet puis relance.',
      edited: "✏️ Code modifié : relance l'autopsie pour que le fantôme l'exécute."
    },
    bestPotion: 'Record Potion',
    bestMonster: 'Record Monstre',
    g4Title: '🧪 La Potion du Savant Fou',
    g4Desc: 'Choisis 3 ingrédients : la baguette magique les remue dans le chaudron. Puis répare le code Python maudit en moins de 10 secondes, sinon la potion explose !',
    brewCheck: '✅ Valider',
    brewReset: '🔄 Nouvelle potion',
    brewMsg: {
      pick: '🪄 Choisis 3 ingrédients pour ta potion...',
      stir: '🌀 La baguette remue le mélange...',
      charging: "⚡ La potion se charge... prépare-toi à corriger le code !",
      challenge: '⏳ VITE ! Corrige le code avant que la potion explose !',
      win: '✨ Magie réussie : la potion est stable !',
      boom: '💥 BOUM ! La potion a explosé...'
    },
    brewWin: (name, s, best) => `✨ Tu as créé : ${name} ! Score : ${s}${best ? ' 🏆 Nouveau record !' : ''}`,
    brewBoom: (sol) => `💥 Trop tard ! La solution était :\n${sol}`,
    g5Title: '⚡ Ressuscite le Monstre de Frankenstein',
    g5Desc: "Le code du monstre a été découpé en morceaux. Clique sur les lignes dans le bon ordre pour recoudre le programme : chaque ligne réveille une partie du corps. Erreur = −3 s. 30 secondes !",
    monIdle: '🧟 Le monstre attend sur la table...',
    monWin: (s, best) => `⚡ IL EST VIVANT ! Score : ${s}${best ? ' 🏆 Nouveau record !' : ''}`,
    monFail: '💀 Trop tard... le monstre reste un tas de code. Voici le bon ordre :',
    chatLintOk: "✅ J'ai disséqué ton code Python : aucune erreur détectée ! Il est en parfaite santé. 🧟",
    chatLintKo: (n) => `🔬 Autopsie terminée : ${n} problème${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''} dans ton code :`,
    chatLintMore: (n) => `... et ${n} autre${n > 1 ? 's' : ''}.`,
    chatLintEnd: 'Corrige ça et renvoie-moi le code, mortel. 👻',
    chatTitle: 'Le Fantôme du Code',
    chatSub: 'Hante tes bugs depuis 1970',
    chatPh: 'Écris au fantôme ou colle ton code Python (Maj+Entrée = nouvelle ligne)...',
    chatSend: 'Envoyer',
    chatTyping: 'Le fantôme écrit',
    chatOpen: 'Parler au Fantôme du Code',
    chatChips: ['Bonjour ! Ça va ?', 'Comment faire une boucle for ?', 'Explique les listes', 'NameError ?', 'Raconte une blague'],
    line: 'Ligne',
    errTag: 'ERREUR',
    warnTag: 'ALERTE',
    musicTip: 'Musique et sons (on/off)',
    bestGhost: 'Record Fantômes',
    g3Title: '👻 Attrape-Fantômes',
    g3Desc: 'Capture les fantômes avec ton rayon ! Évite les citrouilles piégées. 25 secondes.',
    ghostHint: 'Clique sur ▶ Démarrer, puis tire sur les fantômes 👻 🦇 🌟 (pas sur les 🎃 !)',
    ghostEnd: (s, best) => `Partie terminée ! Score : ${s}${best ? ' 🏆 Nouveau record !' : ''}`,
    reportFile: (subject, score, diag, cause, presc) =>
      `=== RAPPORT D'AUTOPSIE ===\nSigné : Pr. Frankenstein\n\nSujet : ${subject}\nScore de Survie : ${score}%\n\nDiagnostic : ${diag}\nCause du décès : ${cause}\n\nPrescriptions :\n${presc.map((p) => '- ' + p).join('\n')}\n`
  },
  en: {
    langBtn: '🌐 FR',
    title: 'CODE AUTOPSY',
    subtitle: "Professor Frankenstein's Laboratory",
    tabLab: '🔬 The Autopsy Lab',
    tabGames: '🕹️ The Lab Mini-Games',
    examples: 'Quick examples:',
    exCursed: '🧟 Cursed code',
    exLate: '😅 Late excuse',
    exAlien: '👽 Alien message',
    placeholder: 'Paste code, a lame excuse or any text here...',
    run: '☣️ Run Autopsy',
    scanning: '⏳ Autopsy in progress...',
    empty: 'The corpse is empty! Paste some text or pick an example.',
    reportTitle: '📋 AUTOPSY REPORT',
    signedBy: 'Signed: Prof. Frankenstein',
    subject: 'Subject:',
    survival: 'Survival Score',
    diagnosis: '🩺 Diagnosis',
    cause: '⚰️ Cause of death',
    prescriptions: '💊 Wacky prescriptions',
    copy: '📋 Copy report',
    copied: '✅ Copied!',
    copyFail: '❌ Copy failed',
    globalScore: 'Global score',
    bestBugs: 'Bugs record',
    bestQuiz: 'Savant record',
    reset: 'Reset',
    g1Title: '☢️ Radioactive Bug Hunt',
    g1Desc: 'Click the bugs before they vanish! 20 seconds.',
    g2Title: "🧪 Mad Scientist's Challenge",
    g2Desc: 'Real computer term or the doctor\'s invention?',
    start: '▶ Start',
    replay: '🔁 Play again',
    real: '✅ Real term',
    fake: "🧬 Doctor's invention",
    bugEnd: (s, best) => `Game over! Score: ${s}${best ? ' 🏆 New record!' : ''}`,
    quizEnd: (s, ok, n, best) => `Done! Score: ${s} (${ok}/${n} correct)${best ? ' 🏆 New record!' : ''}`,
    right: (d, bonus) => `✅ Correct! ${d}${bonus ? ' ⚡ Speed bonus +5' : ''}`,
    wrong: (d) => `❌ Wrong! ${d}`,
    timeout: (d) => `⏰ Time's up! ${d}`,
    realTag: 'Real term.',
    fakeTag: "The doctor's invention.",
    footer: 'No developers were harmed during this autopsy.',
    exPython: '🐍 Buggy Python',
    pyMode: '🐍 Python mode: find the errors in my code',
    pyHint: 'Local heuristic check: this is not a real Python interpreter.',
    errorsTitle: '🐞 Python errors found',
    errorsTitleCode: '🐞 Problems found in the code',
    codeAuto: '💻 Code detected: automatic syntax check enabled.',
    pyOk: '✅ No errors detected: your code is correct!',
    verdictOk: '✅ CORRECT CODE! The patient is in perfect health.',
    verdictWarn: (w) => `✅ CORRECT CODE, with ${w} warning${w > 1 ? 's' : ''} to watch`,
    verdictKo: (e) => `❌ INCORRECT CODE: ${e} error${e > 1 ? 's' : ''} found`,
    verdictLine: 'Verdict',
    clearAll: '🧹 Clear all',
    volTip: 'Master volume',
    musicVolTip: 'Melody volume (sound effects stay on)',
    melodyOff: '🔇 Melody to 0',
    melodyOn: '🎼 Restore melody',
    pyAuto: '🐍 Python code detected: automatic check enabled.',
    tableTitle: '⚰️ Autopsy table: the ghost writes what your code prints',
    tableEmpty: 'Run the autopsy: if your code is correct, the ghost runs it and writes its output here.',
    tableStatus: {
      idle: '',
      loading: '⏳ The ghost is waking Python up... (first time: a few seconds and an internet connection)',
      running: '🔮 The ghost is running your code...',
      output: '✅ Correct code! Here is what your program prints:',
      noOutput: "✅ Correct code, but it doesn't print anything. Add a print() (or console.log()) to see a result.",
      refused: '❌ Incorrect code: the ghost refuses to run it. Fix the errors in the report.',
      notCode: "📜 This isn't code: nothing to run.",
      unsupported: '🔒 The ghost can only run Python and JavaScript.',
      runtimeError: '💥 The code reads fine but crashes when it runs:',
      timeout: '⏱️ The program ran for more than 5 s (infinite loop?): the ghost stopped it.',
      offline: "🌐 Couldn't load Python: check your internet connection and try again.",
      edited: '✏️ Code changed: run the autopsy again so the ghost can run it.'
    },
    bestPotion: 'Potion record',
    bestMonster: 'Monster record',
    g4Title: "🧪 The Mad Scientist's Potion",
    g4Desc: 'Pick 3 ingredients: the magic wand stirs them in the cauldron. Then fix the cursed Python code in under 10 seconds, or the potion explodes!',
    brewCheck: '✅ Check',
    brewReset: '🔄 New potion',
    brewMsg: {
      pick: '🪄 Pick 3 ingredients for your potion...',
      stir: '🌀 The wand stirs the mix...',
      charging: '⚡ The potion is charging... get ready to fix the code!',
      challenge: '⏳ QUICK! Fix the code before the potion explodes!',
      win: '✨ Magic success: the potion is stable!',
      boom: '💥 BOOM! The potion exploded...'
    },
    brewWin: (name, s, best) => `✨ You created: ${name}! Score: ${s}${best ? ' 🏆 New record!' : ''}`,
    brewBoom: (sol) => `💥 Too late! The solution was:\n${sol}`,
    g5Title: "⚡ Revive Frankenstein's Monster",
    g5Desc: "The monster's code was cut into pieces. Click the lines in the right order to stitch the program back: each line wakes up a body part. Mistake = −3 s. 30 seconds!",
    monIdle: '🧟 The monster is waiting on the table...',
    monWin: (s, best) => `⚡ IT'S ALIVE! Score: ${s}${best ? ' 🏆 New record!' : ''}`,
    monFail: '💀 Too late... the monster stays a pile of code. Here is the right order:',
    chatLintOk: '✅ I dissected your Python code: no errors found! It is in perfect health. 🧟',
    chatLintKo: (n) => `🔬 Autopsy done: ${n} problem${n > 1 ? 's' : ''} found in your code:`,
    chatLintMore: (n) => `... and ${n} more.`,
    chatLintEnd: 'Fix that and send me the code again, mortal. 👻',
    chatTitle: 'The Ghost of Code',
    chatSub: 'Haunting your bugs since 1970',
    chatPh: 'Write to the ghost or paste your Python code (Shift+Enter = new line)...',
    chatSend: 'Send',
    chatTyping: 'The ghost is typing',
    chatOpen: 'Talk to the Ghost of Code',
    chatChips: ['Hi! How are you?', 'How do I write a for loop?', 'Explain lists', 'NameError?', 'Tell me a joke'],
    line: 'Line',
    errTag: 'ERROR',
    warnTag: 'WARNING',
    musicTip: 'Music and sounds (on/off)',
    bestGhost: 'Ghosts record',
    g3Title: '👻 Ghost Catcher',
    g3Desc: 'Zap the ghosts with your beam! Avoid the booby-trapped pumpkins. 25 seconds.',
    ghostHint: 'Hit ▶ Start, then shoot the ghosts 👻 🦇 🌟 (not the 🎃!)',
    ghostEnd: (s, best) => `Game over! Score: ${s}${best ? ' 🏆 New record!' : ''}`,
    reportFile: (subject, score, diag, cause, presc) =>
      `=== AUTOPSY REPORT ===\nSigned: Prof. Frankenstein\n\nSubject: ${subject}\nSurvival Score: ${score}%\n\nDiagnosis: ${diag}\nCause of death: ${cause}\n\nPrescriptions:\n${presc.map((p) => '- ' + p).join('\n')}\n`
  }
};

let lang = store.get('lang', null);
if (lang !== 'fr' && lang !== 'en') {
  lang = (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}
const t = (k) => I18N[lang][k];

/* ---------- Exemples ---------- */
const EXAMPLES = {
  fr: {
    cursed:
`// TODO: ne surtout pas toucher, ça marche (on ne sait pas pourquoi)
function sauverLeMonde(x) {
  for (var i = 0; i < 100; i++) {
    for (var j = 0; j < 100; j++) {
      for (var k = 0; k < 100; k++) {
        console.log("ça marche?", i, j, k);
        if (x = true) { x = !x; }
      }
    }
  }
  // FIXME: fuite mémoire de 4 Go
  return eval("x" + "+" + "1");
}`,
    late:
`Bonjour chef, désolé pour le retard. Mon chat a débranché mon réveil, ma voiture a refusé de démarrer par solidarité avec mon réveil, et ensuite un pigeon m'a demandé mon chemin pendant 40 minutes. Je promets que ça ne se reproduira plus (sauf si le pigeon revient).`,
    alien:
`Zorglub kra'tak fnu ! Terrien, nous venons en paix et avec faim. Votre planète possède-t-elle du fromage ? Nous avons garé notre vaisseau sur votre pelouse. Veuillez ne pas le toucher, il est un peu susceptible. Bip boup 42.`,
    python:
`import os

def calculer_moyenne(notes)
    total = 0
    for n in notes:
        total += n
    return total / len(notes)

def saluer(nom):
print "Bonjour " + nom

resultat = calculer_moyenne([12, 15, 9)
if resultat = 10:
    print("Admis")
else if resultat > 5:
    print("Rattrapage")

compteur = 0
while True:
    compteur++
    print(compteur + " essais")

valeur = nombre_mystere * 2
print(valeur / 0)`
  },
  en: {
    cursed:
`// TODO: do NOT touch this, it works (nobody knows why)
function saveTheWorld(x) {
  for (var i = 0; i < 100; i++) {
    for (var j = 0; j < 100; j++) {
      for (var k = 0; k < 100; k++) {
        console.log("does it work?", i, j, k);
        if (x = true) { x = !x; }
      }
    }
  }
  // FIXME: 4 GB memory leak
  return eval("x" + "+" + "1");
}`,
    late:
`Hi boss, sorry I'm late. My cat unplugged my alarm clock, my car refused to start in solidarity with my alarm clock, and then a pigeon asked me for directions for 40 minutes. I promise it won't happen again (unless the pigeon comes back).`,
    alien:
`Zorglub kra'tak fnu! Earthling, we come in peace and hungry. Does your planet have cheese? We parked our spaceship on your lawn. Please do not touch it, it is a bit touchy. Beep boop 42.`,
    python:
`import os

def compute_average(grades)
    total = 0
    for g in grades:
        total += g
    return total / len(grades)

def greet(name):
print "Hello " + name

result = compute_average([12, 15, 9)
if result = 10:
    print("Passed")
else if result > 5:
    print("Retake")

counter = 0
while True:
    counter++
    print(counter + " tries")

value = mystery_number * 2
print(value / 0)`
  }
};

/* ---------- Application de la langue ---------- */
function setLang(l) {
  lang = l;
  store.set('lang', l);
  document.documentElement.lang = l;
  document.title = l === 'fr' ? "L'Autopsie du Code" : 'Code Autopsy';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = I18N[l][el.dataset.i18n];
    if (typeof v === 'string') el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    el.placeholder = I18N[l][el.dataset.i18nPh];
  });
  $('lang-btn').textContent = t('langBtn');
  // Rapport déjà affiché : le régénérer dans la nouvelle langue
  if (lastReport) renderReport(lastReport, false);
  // Jeux : textes dynamiques
  refreshGameTexts();
}

/* =========================================================
   ECG
   ========================================================= */
const ecg = $('ecg');
const ectx = ecg.getContext('2d');
let ecgSpeed = 1;      // échantillons par frame
let ecgMode = 'normal'; // normal | alert | flat
let ecgBuf = [];
let beatPos = 0;

// Un battement : 0 = ligne de base, valeurs négatives = vers le haut
const BEAT = (() => {
  const b = [];
  for (let i = 0; i < 30; i++) b.push(0);
  for (let i = 0; i < 10; i++) b.push(-6 * Math.sin((i / 10) * Math.PI)); // onde P
  for (let i = 0; i < 6; i++) b.push(0);
  b.push(4, 10, -48, -62, 22, 6, 0);                                       // QRS
  for (let i = 0; i < 8; i++) b.push(0);
  for (let i = 0; i < 16; i++) b.push(-12 * Math.sin((i / 16) * Math.PI)); // onde T
  for (let i = 0; i < 20; i++) b.push(0);
  return b;
})();

function resizeEcg() {
  const w = ecg.clientWidth || window.innerWidth;
  ecg.width = w;
  ecgBuf = new Array(w).fill(0);
}

function ecgFrame() {
  const w = ecg.width, h = ecg.height, mid = h * 0.65;
  const steps = Math.max(1, Math.round(ecgSpeed));
  for (let s = 0; s < steps; s++) {
    let v = 0;
    if (ecgMode !== 'flat') {
      v = BEAT[beatPos % BEAT.length] + (Math.random() - 0.5) * (ecgMode === 'alert' ? 3 : 0.8);
      beatPos++;
    }
    ecgBuf.push(v);
    ecgBuf.shift();
  }
  const color = ecgMode === 'alert' ? '#ff2d55' : ecgMode === 'flat' ? '#ffa500' : '#39ff14';
  ectx.clearRect(0, 0, w, h);
  ectx.strokeStyle = color;
  ectx.shadowColor = color;
  ectx.shadowBlur = 10;
  ectx.lineWidth = 2;
  ectx.beginPath();
  for (let x = 0; x < w; x++) {
    const y = mid + ecgBuf[x];
    if (x === 0) ectx.moveTo(x, y); else ectx.lineTo(x, y);
  }
  ectx.stroke();
  requestAnimationFrame(ecgFrame);
}

window.addEventListener('resize', resizeEcg);

/* =========================================================
   ONGLETS
   ========================================================= */
document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + btn.dataset.tab));
    if (btn.dataset.tab !== 'games') { stopBugGame(false); stopQuiz(false); stopGhost(false); abortBrew(); stopMonster(false); }
    Sound.sfx('click');
    refreshTrack();
  });
});

$('lang-btn').addEventListener('click', () => setLang(lang === 'fr' ? 'en' : 'fr'));

/* =========================================================
   ONGLET 1 : AUTOPSIE
   ========================================================= */
document.querySelectorAll('[data-example]').forEach((b) => {
  b.addEventListener('click', () => {
    $('input').value = EXAMPLES[lang][b.dataset.example];
    $('py-mode').checked = b.dataset.example === 'python';
    gwReset();
    Sound.sfx('click');
  });
});

const REPORT = {
  fr: {
    diag: {
      loop: ["Boucles imbriquées détectées : le patient tourne en rond depuis le Big Bang.", "Complexité algorithmique cosmique. Le patient finira son calcul après la mort thermique de l'univers."],
      todo: ["Le patient est rongé par des TODO vieux de trois ans. Pronostic : procrastination terminale.", "Présence de FIXME chroniques. Le patient fait semblant d'aller bien."],
      log: ["Logorrhée de console.log : le patient parle tout seul et personne ne l'écoute.", "Le patient se débogue en criant dans le vide."],
      eval: ["Présence d'eval() : le patient a invité un inconnu à dormir dans son cœur.", "Utilisation d'eval : c'est du jeu de roulette russe avec un revolver chargé de Wi-Fi."],
      excuse: ["Excuse de niveau 7 : cohérence narrative proche de zéro, créativité remarquable.", "Le pigeon est le suspect principal. Le patient souffre d'une imagination aiguë."],
      alien: ["Langage non terrestre détecté. Le patient exige du fromage et une connexion Wi-Fi intergalactique.", "Aucune forme de vie intelligente repérée dans le texte, mais une grande politesse."],
      sleep: ["Syndrome du code écrit à 3 h du matin avec trois cafés dans le sang.", "Le patient a été écrit en état de stress aigu et de pizza froide."],
      py: ["Python a regardé ce code, a soupiré, puis a quitté la salle d'opération.", "Le patient souffre de SyntaxError aiguë. Pronostic : NameError dans la minute, TypeError dans l'heure.", "L'interpréteur refuse d'opérer sans anesthésie générale et sans café."],
      codeBad: ["Le patient a des parenthèses orphelines et des chaînes qui fuient. Opération d'urgence requise.", "Diagnostic : syntaxe en état de choc. Le compilateur a refusé de signer le certificat."],
      codeClean: ["Code correct ! Accolades bien fermées, cœur régulier. Le patient sort de l'hôpital.", "Aucune erreur détectée : ce code est en pleine santé. Le docteur est presque déçu."],
      pyClean: ["Code correct ! Le cœur bat, l'indentation respire, Python est content.", "Patient en pleine forme : aucune erreur détectée. Le docteur range son scalpel, un peu déçu."],
      generic: ["Le patient présente des signes de vie intermittents et un humour douteux.", "Texte en état de mort cérébrale, mais le cœur bat encore (légèrement).", "Syndrome du « ça marche sur ma machine » à un stade avancé.", "Le patient a été nourri exclusivement de Stack Overflow depuis sa naissance."]
    },
    cause: ["Surdose de café et de points-virgules manquants.", "Collision frontale avec une dépendance non maintenue depuis 2012.", "A tenté de déployer un vendredi à 17 h 59.", "Écrasé par un fichier de 40 000 lignes nommé utils.js.", "Dévoré par un pigeon (voir rapport du pigeon).", "Chute libre depuis la production sans filet de sécurité.", "Mort de rire en lisant son propre code."],
    presc: ["Redémarrer le patient, puis recommencer, puis pleurer.", "Offrir un canard en plastique au développeur (obligatoire).", "Boire 2 litres d'eau et 0 café avant de relire le code.", "Appliquer du ruban adhésif sur les bugs visibles.", "Souffler dessus doucement, comme sur une vieille cartouche NES.", "Dire « ça marche sur ma machine » trois fois devant un miroir.", "Consulter un chat : il a toujours un avis sur le clavier.", "Se réconcilier avec le point-virgule.", "Faire un git commit -m \"fix\" et prier.", "Éteindre l'ordinateur, le rallumer, et nier toute responsabilité.", "Prendre une pause de 15 minutes et regarder un pigeon.", "Renommer toutes les variables en noms de pâtes.", "Lire la documentation (traitement expérimental).", "Embaucher un exorciste spécialisé en JavaScript.", "Remplacer le code par un post-it « à refaire »."]
  },
  en: {
    diag: {
      loop: ["Nested loops detected: the patient has been going in circles since the Big Bang.", "Cosmic algorithmic complexity. The patient will finish computing after the heat death of the universe."],
      todo: ["The patient is eaten away by three-year-old TODOs. Prognosis: terminal procrastination.", "Chronic FIXMEs detected. The patient is pretending to be fine."],
      log: ["console.log diarrhea: the patient talks to itself and nobody listens.", "The patient debugs by screaming into the void."],
      eval: ["eval() detected: the patient invited a stranger to sleep in its heart.", "Using eval is Russian roulette with a revolver loaded with Wi-Fi."],
      excuse: ["Level 7 excuse: narrative coherence near zero, remarkable creativity.", "The pigeon is the prime suspect. The patient suffers from acute imagination."],
      alien: ["Non-terrestrial language detected. The patient demands cheese and intergalactic Wi-Fi.", "No intelligent life found in the text, but great politeness."],
      sleep: ["Syndrome of code written at 3 AM with three coffees in the bloodstream.", "The patient was written under acute stress and cold pizza."],
      py: ["Python looked at this code, sighed, and left the operating room.", "The patient suffers from acute SyntaxError. Prognosis: NameError within the minute, TypeError within the hour.", "The interpreter refuses to operate without general anesthesia and coffee."],
      codeBad: ["The patient has orphan brackets and leaking strings. Emergency surgery required.", "Diagnosis: syntax in shock. The compiler refused to sign the certificate."],
      codeClean: ["Correct code! Braces properly closed, steady heartbeat. The patient is discharged.", "No errors detected: this code is in perfect health. The doctor is almost disappointed."],
      pyClean: ["Correct code! The heart beats, the indentation breathes, Python is happy.", "Patient in great shape: no errors detected. The doctor puts away his scalpel, slightly disappointed."],
      generic: ["The patient shows intermittent signs of life and questionable humor.", "Text is brain-dead, but the heart is still beating (barely).", "Advanced stage of the \"works on my machine\" syndrome.", "The patient has been fed exclusively on Stack Overflow since birth."]
    },
    cause: ["Overdose of coffee and missing semicolons.", "Head-on collision with a dependency unmaintained since 2012.", "Tried to deploy on a Friday at 5:59 PM.", "Crushed by a 40,000-line file named utils.js.", "Eaten by a pigeon (see pigeon's report).", "Free fall from production without a safety net.", "Died laughing while reading its own code."],
    presc: ["Restart the patient, then try again, then cry.", "Give the developer a rubber duck (mandatory).", "Drink 2 liters of water and 0 coffee before rereading the code.", "Apply duct tape to visible bugs.", "Gently blow on it, like an old NES cartridge.", "Say \"works on my machine\" three times in front of a mirror.", "Consult a cat: it always has an opinion about keyboards.", "Make peace with the semicolon.", "Run git commit -m \"fix\" and pray.", "Turn the computer off and on again, and deny all responsibility.", "Take a 15-minute break and watch a pigeon.", "Rename every variable after pasta shapes.", "Read the documentation (experimental treatment).", "Hire a JavaScript-specialized exorcist.", "Replace the code with a sticky note saying \"redo\"."]
  }
};

function analyze(text) {
  let score = rand(40, 70);
  const tags = [];
  if (/\b(function|def|fn)\b/.test(text)) score += 10;
  if (/TODO|FIXME/i.test(text)) { score -= 15; tags.push('todo'); }
  if (/console\.log|\bprint\s*\(/.test(text)) { score -= 10; tags.push('log'); }
  if (/for\s*\([^]*for\s*\(/.test(text) || /while[^]*while/.test(text)) { score -= 20; tags.push('loop'); }
  if (/\beval\s*\(/.test(text)) { score -= 15; tags.push('eval'); }
  if (/\/\/|#/.test(text)) score += 5;
  if (/\basync\b|\bawait\b/.test(text)) score += 8;
  if (text.length > 500) score -= 5;
  if (/retard|pigeon|chat|réveil|late|alarm|excuse|boss|chef/i.test(text)) { score -= 5; tags.push('excuse'); }
  if (/zorglub|alien|vaisseau|spaceship|terrien|earthling|fromage|cheese/i.test(text)) { score -= 8; tags.push('alien'); }
  if (/café|coffee|3\s?h|3\s?am|pizza/i.test(text)) tags.push('sleep');
  score = Math.max(0, Math.min(100, score));
  return { score, tags };
}

let lastReport = null; // { subject, score, tags, seed }

// mode : 'python' (vérif Python), 'code' (vérif générique JS/C/Java...), ou null (texte libre)
function buildReport(text, mode) {
  if (mode === true) mode = 'python';
  let score, tags, errors = [];
  if (mode) {
    errors = mode === 'python' ? lintPython(text) : lintCode(text);
    const nErr = errors.filter((e) => e.sev === 'error').length;
    const nWarn = errors.length - nErr;
    // Code correct (aucune erreur) = 100 %. Les alertes sont affichées mais ne retirent rien.
    score = nErr
      ? Math.max(0, Math.min(89, 100 - nErr * 12 - nWarn * 5 + rand(-3, 3)))
      : 100;
    if (mode === 'python') tags = [nErr ? 'py' : 'pyClean'];
    else tags = [nErr ? 'codeBad' : 'codeClean'];
  } else {
    ({ score, tags } = analyze(text));
  }
  return {
    subject: text.trim().replace(/\s+/g, ' ').slice(0, 80) + (text.trim().length > 80 ? '…' : ''),
    score,
    tags,
    lint: mode || null,
    py: mode === 'python',
    errors,
    // indices stables pour pouvoir régénérer dans l'autre langue
    diagIdx: Math.random(),
    causeIdx: Math.random(),
    prescIdx: shuffle([...Array(15).keys()]).slice(0, 3)
  };
}

function renderReport(r, animate) {
  const R = REPORT[lang];
  const key = r.tags.length ? r.tags[Math.floor(r.diagIdx * r.tags.length)] : 'generic';
  const pool = R.diag[key] || R.diag.generic;
  const diag = pool[Math.floor(r.diagIdx * 1000) % pool.length];
  const cause = R.cause[Math.floor(r.causeIdx * R.cause.length)];
  const presc = r.prescIdx.map((i) => R.presc[i % R.presc.length]);

  $('r-subject').textContent = r.subject;
  $('r-score').textContent = r.score + '%';
  $('r-diagnosis').textContent = diag;
  $('r-cause').textContent = cause;
  const ul = $('r-prescriptions');
  ul.textContent = '';
  presc.forEach((p) => { const li = document.createElement('li'); li.textContent = p; ul.appendChild(li); });

  const g = $('r-gauge');
  const color = r.score <= 30 ? '#ff2d55' : r.score <= 60 ? '#ffa500' : '#39ff14';
  g.style.background = color;
  g.style.color = color;
  if (animate) {
    g.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => { g.style.width = r.score + '%'; }));
  } else {
    g.style.width = r.score + '%';
  }
  let text = I18N[lang].reportFile(r.subject, r.score, diag, cause, presc);

  // Section des erreurs (Python ou code générique)
  const box = $('r-errors-box');
  const errTitle = r.py ? t('errorsTitle') : t('errorsTitleCode');
  box.querySelector('h3').textContent = errTitle;
  if (r.lint) {
    const eul = $('r-errors');
    eul.textContent = '';
    const lines = [];
    if (!r.errors.length) {
      const li = document.createElement('li');
      li.className = 'ok';
      li.textContent = t('pyOk');
      eul.appendChild(li);
      lines.push(t('pyOk'));
    } else {
      r.errors.forEach((e) => {
        const tag = e.sev === 'error' ? t('errTag') : t('warnTag');
        const msg = `${t('line')} ${e.line} [${tag}] ${PYMSG[lang][e.code](e.arg)}`;
        const li = document.createElement('li');
        li.className = e.sev;
        li.textContent = msg;
        eul.appendChild(li);
        lines.push('- ' + msg);
      });
    }
    box.classList.remove('hidden');
    text += `\n${errTitle}\n${lines.join('\n')}\n`;
  } else {
    box.classList.add('hidden');
  }

  // Verdict bien visible : CORRECT / INCORRECT
  const v = $('r-verdict');
  if (r.lint) {
    const nErr = r.errors.filter((e) => e.sev === 'error').length;
    const nWarn = r.errors.length - nErr;
    let msg, cls;
    if (nErr) { msg = t('verdictKo')(nErr); cls = 'ko'; }
    else if (nWarn) { msg = t('verdictWarn')(nWarn); cls = 'warn'; }
    else { msg = t('verdictOk'); cls = 'ok'; }
    if (r.auto) msg += '\n' + (r.py ? t('pyAuto') : t('codeAuto'));
    v.textContent = msg;
    v.style.whiteSpace = 'pre-line';
    v.className = 'verdict ' + cls;
    text = text.replace('\n\n', `\n\n${t('verdictLine')} : ${msg.split('\n')[0]}\n\n`);
  } else {
    v.className = 'verdict hidden';
    v.textContent = '';
  }
  r.text = text;
  $('report').classList.remove('hidden');
}

let analyzing = false;
$('run-btn').addEventListener('click', startAutopsy);

// Lance le scan laser. Renvoie 'ok', 'busy' ou 'empty'.
function startAutopsy() {
  if (analyzing) return 'busy';
  const text = $('input').value;
  if (!text.trim()) {
    alert(t('empty'));
    return 'empty';
  }
  analyzing = true;
  const btn = $('run-btn');
  btn.disabled = true;
  btn.textContent = t('scanning');
  $('scan-box').classList.add('scanning');
  $('report').classList.add('hidden');
  ecgMode = 'alert';
  ecgSpeed = 3;
  Sound.sfx('click');
  refreshTrack();

  let pct = 0;
  const counter = $('counter');
  const iv = setInterval(() => {
    pct = Math.min(100, pct + rand(2, 6));
    counter.textContent = pct + '%';
    if (pct >= 100) {
      clearInterval(iv);
      finishAutopsy(text);
    }
  }, 70);
  return 'ok';
}

// Reconnaît un texte qui ressemble fortement à du Python (et pas à du JavaScript ou à de la prose)
function looksLikePython(text) {
  const signals = [
    /^\s*(async\s+)?def\s+\w+\s*\(.*\)?\s*:?\s*$/m,
    /^\s*(import\s+[\w.]+|from\s+[\w.]+\s+import\b)/m,
    /^\s*class\s+\w+.*:\s*$/m,
    /^\s*(if|elif|else|for|while|try|except|with)\b.*:\s*$/m,
    /^\s*print\s*\(/m,
    /^\s*print\s+["'\w]/m,
    /^\s*\w+\s*=\s*(input|int|len|range|str|float)\s*\(/m
  ];
  const hits = signals.filter((re) => re.test(text)).length;
  const braceLines = (text.match(/[{};]\s*$/gm) || []).length;
  const jsWords = /\b(function|const|let|var)\s+\w|console\.log|=>/.test(text);
  return hits >= 1 && braceLines <= 1 && !jsWords;
}

// Reconnaît du code « à accolades » (JavaScript, C, Java, PHP...) : au moins 2 indices
function looksLikeCode(text) {
  // Une page HTML (au moins 2 balises connues) compte comme du code
  if ((text.match(/<\/?(!doctype|html|head|body|div|span|p|a|h[1-6]|ul|li|script|style|section|button|form|input|img)\b/gi) || []).length >= 2) return true;
  const signals = [
    /[{}]/,
    /;\s*$/m,
    /\b(function|const|let|var|return|class|public|private|static|void|int|float|double|char|struct|#include|import|package|namespace|echo|printf|console\.log)\b/,
    /=>/,
    /\b\w+\s*\([^()\n]*\)\s*[;{]/
  ];
  return signals.filter((re) => re.test(text)).length >= 2;
}

// Vérification générique : parenthèses, chaînes, commentaires, pièges classiques
function lintCode(src) {
  const errs = [];
  const add = (line, code, arg) => errs.push({ line, code, arg, sev: PY_WARN.has(code) ? 'warn' : 'error' });
  const raw = src.replace(/\r\n?/g, '\n').split('\n');
  const stack = [];
  const closers = { ')': '(', ']': '[', '}': '{' };
  let block = 0, tpl = 0; // ligne d'ouverture d'un /* */ ou d'un `template`
  const clean = [];
  const isHtml = (src.match(/<\/?[a-z][\w-]*[\s>]/gi) || []).length >= 2;
  raw.forEach((line, idx) => {
    const n = idx + 1;
    if (/\b(TODO|FIXME)\b/.test(line)) add(n, 'todo');
    let out = '', i = 0, str = null;
    while (i < line.length) {
      const c = line[i];
      if (block) {
        if (line.startsWith('*/', i)) { block = 0; i += 2; } else i++;
        continue;
      }
      if (tpl) {
        if (c === '\\') { i += 2; continue; }
        if (c === '`') { tpl = 0; out += '`'; }
        i++;
        continue;
      }
      if (str) {
        if (c === '\\') { i += 2; continue; }
        if (c === str) { str = null; out += c; }
        i++;
        continue;
      }
      if (line.startsWith('//', i)) break;
      if (line.startsWith('/*', i)) { block = n; i += 2; continue; }
      if (c === '`') { tpl = n; out += c; i++; continue; }
      if (c === '"' || c === "'") { str = c; out += c; i++; continue; }
      if ('([{'.includes(c)) stack.push({ ch: c, line: n });
      else if (')]}'.includes(c)) {
        const top = stack.pop();
        if (!top) add(n, 'strayBracket', c);
        else if (top.ch !== closers[c]) {
          add(n, 'bracketMismatch', { open: top.ch, close: c });
          if (stack.length && stack[stack.length - 1].ch === closers[c]) stack.pop();
        }
      }
      out += c;
      i++;
    }
    // En HTML, une apostrophe dans le texte (« l'autopsie ») n'est pas une chaîne non fermée
    if (str && !isHtml) add(n, 'unclosedString');
    clean.push(out);
  });
  if (block) add(block, 'unclosedComment');
  if (tpl) add(tpl, 'unclosedString');
  if (stack.length) add(stack[0].line, 'unclosedBracket', stack[0].ch);

  clean.forEach((code, idx) => {
    const n = idx + 1;
    // if (x = 5) : affectation au lieu de comparaison
    const m = code.match(/\b(if|while)\s*\((.*)\)/);
    if (m && /(^|[^=!<>+\-*/%&|^])=(?!=)/.test(m[2]) && !/=>/.test(m[2])) add(n, 'assignInCond');
    if (/\beval\s*\(/.test(code)) add(n, 'evalUse');
  });
  const body = clean.join('\n');
  const wt = body.search(/\bwhile\s*\(\s*(true|1)\s*\)|\bfor\s*\(\s*;\s*;\s*\)/);
  if (wt >= 0 && !/\b(break|return|throw|exit)\b/.test(body.slice(wt))) {
    add(body.slice(0, wt).split('\n').length, 'jsInfinite');
  }
  const loops = body.match(/\b(for|while)\s*\(/g) || [];
  if (loops.length >= 3 && /\bfor\s*\([^]*\bfor\s*\([^]*\bfor\s*\(/.test(body)) {
    add(body.slice(0, body.search(/\bfor\s*\(/)).split('\n').length, 'nestedLoops');
  }

  const uniq = [];
  const keys = new Set();
  errs.forEach((e) => {
    const key = e.line + ':' + e.code + ':' + JSON.stringify(e.arg);
    if (!keys.has(key)) { keys.add(key); uniq.push(e); }
  });
  uniq.sort((a, b) => a.line - b.line);
  return uniq.slice(0, 12);
}

// Bouton « Tout effacer » : vide le texte, le rapport et l'option Python
function clearLab() {
  if (analyzing) return;
  $('input').value = '';
  $('py-mode').checked = false;
  $('report').classList.add('hidden');
  $('r-verdict').className = 'verdict hidden';
  $('r-verdict').textContent = '';
  $('r-errors').textContent = '';
  $('r-prescriptions').textContent = '';
  $('counter').textContent = '0%';
  lastReport = null;
  Sound.sfx('zap');
  $('input').focus();
  gwReset();
}
$('clear-btn').addEventListener('click', clearLab);

function finishAutopsy(text) {
  const flash = $('flash');
  flash.classList.remove('go');
  void flash.offsetWidth;
  flash.classList.add('go');

  ecgMode = 'flat';
  setTimeout(() => {
    ecgMode = 'normal';
    ecgSpeed = 1;
  }, 900);

  $('scan-box').classList.remove('scanning');
  $('counter').textContent = '0%';
  Sound.sfx('flash');
  // Détection automatique : si ça ressemble à du Python, on le vérifie même sans la case
  // Sinon, si ça ressemble à du code (JS, C, Java...), on vérifie la syntaxe générale
  let auto = false;
  let mode = null;
  if ($('py-mode').checked) mode = 'python';
  else if (looksLikePython(text)) { $('py-mode').checked = true; mode = 'python'; auto = true; }
  else if (looksLikeCode(text)) { mode = 'code'; auto = true; }
  lastReport = buildReport(text, mode);
  lastReport.auto = auto;
  renderReport(lastReport, true);
  ghostRun(lastReport, text); // le fantôme exécute le code s'il est correct et écrit sa sortie
  if (lastReport.lint) Sound.sfx(lastReport.errors.some((e) => e.sev === 'error') ? 'bad' : 'fanfare');
  $('report').scrollIntoView({ behavior: 'smooth', block: 'start' });

  const btn = $('run-btn');
  btn.disabled = false;
  btn.textContent = t('run');
  analyzing = false;
  refreshTrack();
}

$('copy-btn').addEventListener('click', async () => {
  if (!lastReport) return;
  const btn = $('copy-btn');
  let ok = false;
  try {
    await navigator.clipboard.writeText(lastReport.text);
    ok = true;
  } catch (e) {
    // Repli pour file:// où l'API clipboard peut être bloquée
    const ta = document.createElement('textarea');
    ta.value = lastReport.text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    document.body.removeChild(ta);
  }
  btn.textContent = ok ? t('copied') : t('copyFail');
  setTimeout(() => { btn.textContent = t('copy'); }, 1800);
});

/* =========================================================
   ONGLET 2 : MINI-JEUX
   ========================================================= */
let globalScore = parseInt(store.get('globalScore', '0'), 10) || 0;
let bestBugs = parseInt(store.get('bestBugs', '0'), 10) || 0;
let bestQuiz = parseInt(store.get('bestQuiz', '0'), 10) || 0;
let bestGhost = parseInt(store.get('bestGhost', '0'), 10) || 0;
let bestPotion = parseInt(store.get('bestPotion', '0'), 10) || 0;
let bestMonster = parseInt(store.get('bestMonster', '0'), 10) || 0;

function updateScoreboard() {
  $('global-score').textContent = globalScore;
  $('best-bugs').textContent = bestBugs;
  $('best-quiz').textContent = bestQuiz;
  $('best-ghost').textContent = bestGhost;
  $('best-potion').textContent = bestPotion;
  $('best-monster').textContent = bestMonster;
}

function addGlobal(n) {
  globalScore += Math.max(0, n);
  store.set('globalScore', globalScore);
  updateScoreboard();
}

$('reset-btn').addEventListener('click', () => {
  globalScore = 0; bestBugs = 0; bestQuiz = 0; bestGhost = 0; bestPotion = 0; bestMonster = 0;
  ['globalScore', 'bestBugs', 'bestQuiz', 'bestGhost', 'bestPotion', 'bestMonster'].forEach((k) => store.set(k, 0));
  updateScoreboard();
});

/* ---------- Jeu 1 : Chasse aux bugs ---------- */
const BUGS = ['🐛', '👻', '☢️', '💀', '🕷️'];
const grid = $('bug-grid');
const cells = [];
for (let i = 0; i < 20; i++) {
  const c = document.createElement('button');
  c.type = 'button';
  c.className = 'cell';
  c.addEventListener('click', () => hitCell(i));
  grid.appendChild(c);
  cells.push({ el: c, active: false, timer: null });
}

let bug = { running: false, score: 0, time: 20, tick: null, spawn: null, started: 0, ended: false };

function clearCell(i) {
  const c = cells[i];
  clearTimeout(c.timer);
  c.active = false;
  c.el.textContent = '';
  c.el.className = 'cell';
}

function hitCell(i) {
  if (!bug.running || !cells[i].active) return;
  clearCell(i);
  cells[i].el.classList.add('hit');
  setTimeout(() => { if (!cells[i].active) cells[i].el.classList.remove('hit'); }, 150);
  bug.score += 10;
  $('bug-score').textContent = bug.score;
  Sound.sfx('hit');
}

function spawnBug() {
  if (!bug.running) return;
  const free = cells.map((c, i) => (c.active ? -1 : i)).filter((i) => i >= 0);
  if (free.length) {
    const i = pick(free);
    const c = cells[i];
    c.active = true;
    c.el.textContent = pick(BUGS);
    c.el.className = 'cell bug';
    c.timer = setTimeout(() => {
      if (!c.active) return;
      clearCell(i);
      bug.score = Math.max(0, bug.score - 2);
      $('bug-score').textContent = bug.score;
      Sound.sfx('miss');
    }, 1500);
  }
  const fast = bug.time <= 10;
  bug.spawn = setTimeout(spawnBug, fast ? rand(400, 800) : rand(600, 1200));
}

function startBugGame() {
  stopBugGame(false);
  bug = { running: true, score: 0, time: 20, tick: null, spawn: null };
  $('bug-score').textContent = '0';
  $('bug-time').textContent = '20';
  $('bug-result').textContent = '';
  $('bug-start').disabled = true;
  bug.tick = setInterval(() => {
    bug.time--;
    $('bug-time').textContent = bug.time;
    if (bug.time <= 0) stopBugGame(true);
  }, 1000);
  spawnBug();
}

function stopBugGame(finished) {
  if (!bug.running) return;
  bug.running = false;
  clearInterval(bug.tick);
  clearTimeout(bug.spawn);
  cells.forEach((_, i) => clearCell(i));
  $('bug-start').disabled = false;
  $('bug-start').textContent = t('replay');
  if (finished) {
    const isBest = bug.score > bestBugs;
    if (isBest) { bestBugs = bug.score; store.set('bestBugs', bestBugs); }
    addGlobal(bug.score);
    Sound.sfx('fanfare');
    $('bug-result').textContent = t('bugEnd')(bug.score, isBest);
    bug.lastResult = true;
  }
}

$('bug-start').addEventListener('click', startBugGame);

/* ---------- Jeu 2 : Défi du Savant Fou ---------- */
// [terme FR, terme EN, vrai ?, définition FR, définition EN]
const QUIZ = [
  ['Heisenbug', 'Heisenbug', true, "Un bug qui disparaît quand on essaie de l'observer.", 'A bug that disappears when you try to observe it.'],
  ['Schrödingware', 'Schrödingware', false, "Un logiciel à la fois fonctionnel et cassé tant qu'on ne l'a pas lancé.", 'Software both working and broken until you run it.'],
  ['Rubber Duck Debugging', 'Rubber Duck Debugging', true, 'Expliquer son code à un canard en plastique pour trouver le bug.', 'Explaining your code to a rubber duck to find the bug.'],
  ['Callback Quantique', 'Quantum Callback', false, "Une fonction appelée avant même d'avoir été définie.", 'A function called before it was even defined.'],
  ['Yak Shaving', 'Yak Shaving', true, "Enchaîner des tâches secondaires sans fin avant de faire la vraie tâche.", 'Chaining endless side tasks before doing the real one.'],
  ['Spaghetti Code', 'Spaghetti Code', true, 'Code au flux de contrôle tellement emmêlé qu\'on ne le suit plus.', 'Code with control flow so tangled nobody can follow it.'],
  ['Mutex Dansant', 'Dancing Mutex', false, 'Un verrou qui change de thread au rythme de la musique.', 'A lock that switches threads to the beat of the music.'],
  ['Bikeshedding', 'Bikeshedding', true, 'Débattre longuement de détails triviaux en ignorant les sujets importants.', 'Debating trivial details at length while ignoring what matters.'],
  ['Pointeur Grincheux', 'Grumpy Pointer', false, 'Un pointeur qui refuse de pointer vers autre chose que null.', 'A pointer that refuses to point to anything but null.'],
  ['Memory Leak', 'Memory Leak', true, 'Mémoire allouée jamais libérée.', 'Memory that is allocated and never freed.'],
  ['Cookie Monster Pattern', 'Cookie Monster Pattern', false, 'Design pattern où une classe dévore tous les cookies du navigateur.', 'Design pattern where a class eats every browser cookie.'],
  ['Race Condition', 'Race Condition', true, "Résultat qui dépend de l'ordre imprévisible d'exécution de threads.", 'An outcome depending on the unpredictable order of threads.'],
  ['Bit Rot', 'Bit Rot', true, 'Dégradation lente des logiciels ou des données avec le temps.', 'Slow decay of software or data over time.'],
  ['Compilateur Hypocondriaque', 'Hypochondriac Compiler', false, "Un compilateur qui voit des erreurs partout, même dans les commentaires.", 'A compiler that sees errors everywhere, even in comments.'],
  ['Cargo Cult Programming', 'Cargo Cult Programming', true, 'Copier du code sans comprendre pourquoi il marche.', 'Copying code without understanding why it works.'],
  ['Stack Overflowcalypse', 'Stack Overflowcalypse', false, "La fin du monde causée par une récursion infinie.", 'The end of the world caused by infinite recursion.'],
  ['Zombie Process', 'Zombie Process', true, "Processus terminé mais encore présent dans la table des processus.", 'A finished process still listed in the process table.'],
  ['Boucle Vampire', 'Vampire Loop', false, "Une boucle qui ne tourne que la nuit et boit le CPU.", 'A loop that only runs at night and drinks the CPU.'],
  ['Technical Debt', 'Technical Debt', true, 'Coût futur de raccourcis pris aujourd\'hui dans le code.', 'The future cost of shortcuts taken in code today.'],
  ['Variable Procrastinatrice', 'Procrastinating Variable', false, "Une variable qui ne s'initialise que la veille du déploiement.", 'A variable that only initializes the day before deployment.'],
  ['Fork Bomb', 'Fork Bomb', true, "Processus qui se clone sans fin jusqu'à saturer le système.", 'A process that endlessly clones itself until the system is saturated.'],
  ['Git Blâme Émotionnel', 'Emotional Git Blame', false, "Commande qui dit qui a cassé le code et ce qu'il ressentait.", 'A command telling who broke the code and how they felt.']
];

const quiz = { running: false, i: 0, score: 0, ok: 0, list: [], start: 0, timer: null, answered: false, last: null };
const QUIZ_TIME = 8000;

function stopQuiz(reset) {
  clearInterval(quiz.timer);
  if (quiz.running && reset !== false) { /* no-op */ }
  quiz.running = false;
  $('quiz-real').disabled = true;
  $('quiz-fake').disabled = true;
  $('quiz-start').disabled = false;
}

function startQuiz() {
  clearInterval(quiz.timer);
  Object.assign(quiz, { running: true, i: 0, score: 0, ok: 0, list: shuffle(QUIZ).slice(0, 10), answered: false, last: null });
  $('quiz-score').textContent = '0';
  $('quiz-result').textContent = '';
  $('quiz-start').disabled = true;
  nextQuestion();
}

function nextQuestion() {
  if (quiz.i >= quiz.list.length) return endQuiz();
  const q = quiz.list[quiz.i];
  quiz.answered = false;
  $('quiz-n').textContent = quiz.i + 1;
  $('quiz-term').textContent = lang === 'fr' ? q[0] : q[1];
  $('quiz-feedback').textContent = '';
  $('quiz-feedback').className = 'feedback';
  $('quiz-real').disabled = false;
  $('quiz-fake').disabled = false;
  quiz.start = Date.now();
  const bar = $('quiz-bar');
  clearInterval(quiz.timer);
  quiz.timer = setInterval(() => {
    const left = Math.max(0, 1 - (Date.now() - quiz.start) / QUIZ_TIME);
    bar.style.width = (left * 100) + '%';
    if (left <= 0) { clearInterval(quiz.timer); answer(null); }
  }, 50);
}

function answer(choice) {
  if (!quiz.running || quiz.answered) return;
  quiz.answered = true;
  clearInterval(quiz.timer);
  $('quiz-real').disabled = true;
  $('quiz-fake').disabled = true;
  const q = quiz.list[quiz.i];
  const elapsed = Date.now() - quiz.start;
  const tag = (q[2] ? t('realTag') : t('fakeTag')) + ' ';
  const def = tag + (lang === 'fr' ? q[3] : q[4]);
  const fb = $('quiz-feedback');
  quiz.last = { q, outcome: null, bonus: false };
  if (choice === null) {
    Sound.sfx('bad');
    fb.textContent = t('timeout')(def);
    fb.className = 'feedback ko';
    quiz.last.outcome = 'timeout';
  } else if (choice === q[2]) {
    const bonus = elapsed < 3000;
    Sound.sfx('good');
    quiz.score += 15 + (bonus ? 5 : 0);
    quiz.ok++;
    fb.textContent = t('right')(def, bonus);
    fb.className = 'feedback ok';
    quiz.last.outcome = 'right';
    quiz.last.bonus = bonus;
  } else {
    Sound.sfx('bad');
    fb.textContent = t('wrong')(def);
    fb.className = 'feedback ko';
    quiz.last.outcome = 'wrong';
  }
  $('quiz-score').textContent = quiz.score;
  quiz.i++;
  quiz.timer = setTimeout(() => { if (quiz.running) nextQuestion(); }, 2200);
}

function endQuiz() {
  quiz.running = false;
  clearTimeout(quiz.timer);
  $('quiz-term').textContent = '—';
  $('quiz-bar').style.width = '100%';
  $('quiz-start').disabled = false;
  $('quiz-start').textContent = t('replay');
  const isBest = quiz.score > bestQuiz;
  if (isBest) { bestQuiz = quiz.score; store.set('bestQuiz', bestQuiz); }
  addGlobal(quiz.score);
  Sound.sfx('fanfare');
  $('quiz-result').textContent = t('quizEnd')(quiz.score, quiz.ok, quiz.list.length, isBest);
  quiz.finished = { isBest };
}

$('quiz-real').addEventListener('click', () => answer(true));
$('quiz-fake').addEventListener('click', () => answer(false));
$('quiz-start').addEventListener('click', startQuiz);

// Met à jour les textes dynamiques des jeux au changement de langue
function refreshGameTexts() {
  const started1 = $('bug-start').textContent !== '' && bug.lastResult;
  $('bug-start').textContent = bug.lastResult ? t('replay') : t('start');
  $('quiz-start').textContent = quiz.finished ? t('replay') : t('start');
  if (!analyzing) $('run-btn').textContent = t('run');
  if (quiz.running && quiz.list[quiz.i - (quiz.answered ? 1 : 0)]) {
    const idx = quiz.i - (quiz.answered ? 1 : 0);
    const q = quiz.list[idx];
    $('quiz-term').textContent = lang === 'fr' ? q[0] : q[1];
    if (quiz.answered && quiz.last) {
      const def = (q[2] ? t('realTag') : t('fakeTag')) + ' ' + (lang === 'fr' ? q[3] : q[4]);
      const o = quiz.last.outcome;
      $('quiz-feedback').textContent = o === 'right' ? t('right')(def, quiz.last.bonus) : o === 'wrong' ? t('wrong')(def) : t('timeout')(def);
    }
  }
  void started1;
  $('ghost-start').textContent = ghost.lastResult ? t('replay') : t('start');
  $('ghost-arena').dataset.hint = t('ghostHint');
  if (typeof renderChat === 'function') { renderChat(); renderBrew(); renderMonster(); gwRender(); }
  updateMusicBtn();
}

/* =========================================================
   SON : musique synthétisée (Web Audio, aucun fichier) + effets
   ========================================================= */
const Sound = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, master = null, musicBus = null, sfxBus = null, noiseBuf = null;
  let timer = null, track = 'lab', step = 0, nextTime = 0, started = false;
  let enabled = store.get('music', '1') === '1';
  let volume = parseFloat(store.get('vol', '0.5'));
  if (isNaN(volume)) volume = 0.5;
  volume = Math.min(1, Math.max(0, volume));
  // Volume de la mélodie seule (0 = mélodie coupée, les effets sonores restent)
  let musicVol = parseFloat(store.get('musicVol', '0.9'));
  if (isNaN(musicVol)) musicVol = 0.9;
  musicVol = Math.min(1, Math.max(0, musicVol));

  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const seq = (map) => {
    const a = new Array(32).fill(0);
    Object.keys(map).forEach((k) => { a[Number(k)] = map[k]; });
    return a;
  };
  const roots = (arr) => {
    const m = {};
    arr.forEach((n, i) => { m[i * 4] = n; });
    return seq(m);
  };

  // Chaque piste : 32 pas de double-croche, bouclés.
  const TRACKS = {
    // Laboratoire : ambiance sombre, nappes et battement de coeur
    lab: {
      bpm: 78, lw: 'triangle', lg: 0.18, lenL: 3,
      lead: seq({ 0: 69, 4: 72, 8: 76, 12: 72, 16: 69, 20: 71, 24: 74, 28: 71, 30: 72 }),
      bw: 'sine', bg: 0.32, lenB: 7, bass: seq({ 0: 45, 8: 45, 16: 41, 24: 43 }),
      pad: { 0: [57, 60, 64], 16: [53, 57, 60] }, perc: 'k..k....'
    },
    // Analyse en cours : tension
    tension: {
      bpm: 150, lw: 'sawtooth', lg: 0.06, lenL: 1,
      lead: Array.from({ length: 32 }, (_, i) => [57, 60, 64, 60][i % 4] + (i >= 16 ? 1 : 0)),
      bw: 'square', bg: 0.1, lenB: 3, bass: roots([45, 45, 44, 44, 43, 43, 44, 44]),
      perc: 'k.h.k.hh'
    },
    // Arcade : chiptune entraînant
    arcade: {
      bpm: 132, lw: 'square', lg: 0.07, lenL: 1.6,
      lead: seq({ 0: 69, 2: 72, 4: 76, 6: 72, 8: 74, 10: 77, 12: 81, 14: 77, 16: 76, 18: 72, 20: 69, 22: 72, 24: 67, 26: 71, 28: 74, 30: 71 }),
      bw: 'triangle', bg: 0.3, lenB: 3, bass: roots([45, 45, 41, 41, 43, 43, 40, 40]),
      perc: 'k.hhk.h.'
    },
    // Fantômes : thème hanté
    ghost: {
      bpm: 104, lw: 'triangle', lg: 0.16, lenL: 2,
      lead: seq({ 0: 76, 2: 75, 4: 76, 6: 75, 8: 76, 10: 71, 12: 74, 14: 72, 16: 69, 20: 60, 22: 64, 24: 69, 26: 71, 28: 64, 30: 68 }),
      bw: 'sine', bg: 0.3, lenB: 8, bass: seq({ 0: 45, 8: 40, 16: 45, 24: 40 }),
      pad: { 0: [45, 52, 57], 16: [44, 52, 56] }, perc: 'k.......'
    }
  };

  function tone(f, t, d, type, g, dest, f2) {
    const o = ctx.createOscillator();
    const a = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    a.gain.setValueAtTime(0.0001, t);
    a.gain.exponentialRampToValueAtTime(g, t + 0.01);
    a.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(a); a.connect(dest);
    o.start(t); o.stop(t + d + 0.05);
  }

  function pad(notes, t, d) {
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 700;
    f.connect(musicBus);
    notes.forEach((n) => {
      const o = ctx.createOscillator();
      const a = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.value = mtof(n);
      a.gain.setValueAtTime(0.0001, t);
      a.gain.linearRampToValueAtTime(0.05, t + d * 0.3);
      a.gain.linearRampToValueAtTime(0.0001, t + d);
      o.connect(a); a.connect(f);
      o.start(t); o.stop(t + d + 0.05);
    });
  }

  function noise(t, d, g, hp, dest) {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = hp;
    const a = ctx.createGain();
    a.gain.setValueAtTime(g, t);
    a.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f); f.connect(a); a.connect(dest);
    s.start(t); s.stop(t + d + 0.02);
  }

  function kick(t) {
    const o = ctx.createOscillator();
    const a = ctx.createGain();
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    a.gain.setValueAtTime(0.5, t);
    a.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    o.connect(a); a.connect(musicBus);
    o.start(t); o.stop(t + 0.25);
  }

  function playStep(T, s, time, sd) {
    if (T.lead[s]) tone(mtof(T.lead[s]), time, sd * T.lenL, T.lw, T.lg, musicBus);
    if (T.bass[s]) tone(mtof(T.bass[s]), time, sd * T.lenB, T.bw, T.bg, musicBus);
    if (T.pad && T.pad[s]) pad(T.pad[s], time, sd * 16);
    const p = T.perc[s % T.perc.length];
    if (p === 'k') kick(time);
    else if (p === 'h') noise(time, 0.05, 0.12, 7000, musicBus);
  }

  function loop() {
    const T = TRACKS[track];
    if (!ctx || !T) return;
    // Mélodie à 0 : on ne programme aucune note
    if (musicVol <= 0) { nextTime = ctx.currentTime + 0.05; return; }
    const sd = 60 / T.bpm / 4;
    if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;
    while (nextTime < ctx.currentTime + 0.2) {
      playStep(T, step, nextTime, sd);
      nextTime += sd;
      step = (step + 1) % 32;
    }
  }

  function ensure() {
    if (ctx) return true;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = volume; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = musicVol; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  function run() {
    if (!ctx || timer) return;
    nextTime = ctx.currentTime + 0.05;
    timer = setInterval(loop, 50);
  }
  function halt() { clearInterval(timer); timer = null; }

  function unlock() {
    if (started) return;
    started = true;
    if (!ensure()) return;
    ctx.resume();
    if (enabled) run();
  }

  function toggle() {
    if (!started) { unlock(); return; }   // 1er clic : lance simplement la musique
    enabled = !enabled;
    store.set('music', enabled ? '1' : '0');
    if (!ensure()) return;
    if (enabled) { ctx.resume(); run(); } else { halt(); }
  }

  function setTrack(name) {
    if (name === track) return;
    track = name;
    step = 0;
    if (ctx) nextTime = ctx.currentTime + 0.05;
  }

  function setVolume(v) {
    volume = Math.min(1, Math.max(0, v));
    store.set('vol', volume);
    if (master) master.gain.value = volume;
  }

  function setMusicVolume(v) {
    musicVol = Math.min(1, Math.max(0, v));
    store.set('musicVol', musicVol);
    if (musicBus) musicBus.gain.setTargetAtTime(musicVol, ctx.currentTime, 0.05);
  }

  function sfx(name) {
    if (!ctx || !enabled || ctx.state !== 'running') return;
    const t = ctx.currentTime + 0.001;
    switch (name) {
      case 'click': tone(660, t, 0.06, 'square', 0.15, sfxBus); break;
      case 'hit': tone(500, t, 0.12, 'square', 0.22, sfxBus, 1200); break;
      case 'miss': tone(220, t, 0.2, 'sawtooth', 0.15, sfxBus, 90); break;
      case 'good': [523, 659, 784].forEach((f, i) => tone(f, t + i * 0.07, 0.14, 'triangle', 0.3, sfxBus)); break;
      case 'bad': tone(180, t, 0.3, 'sawtooth', 0.22, sfxBus, 70); break;
      case 'ghost':
        tone(900, t, 0.35, 'sine', 0.3, sfxBus, 200);
        tone(450, t, 0.35, 'triangle', 0.18, sfxBus, 100);
        break;
      case 'zap': tone(1500, t, 0.12, 'sawtooth', 0.1, sfxBus, 300); break;
      case 'flash':
        noise(t, 0.6, 0.5, 1500, sfxBus);
        tone(100, t, 0.8, 'sawtooth', 0.25, sfxBus, 1200);
        break;
      case 'fanfare': [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.12, 0.25, 'square', 0.18, sfxBus)); break;
      case 'eat': [0, 0.09].forEach((d) => tone(320, t + d, 0.07, 'square', 0.2, sfxBus, 160)); break;
      case 'grow': [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.08, 0.18, 'triangle', 0.28, sfxBus)); break;
      case 'alarm': tone(880, t, 0.12, 'square', 0.12, sfxBus); tone(660, t + 0.15, 0.12, 'square', 0.12, sfxBus); break;
      case 'die': [440, 392, 349, 262].forEach((f, i) => tone(f, t + i * 0.25, 0.3, 'sawtooth', 0.2, sfxBus, f * 0.9)); break;
      default: break;
    }
  }

  // Pause quand l'onglet du navigateur est caché
  document.addEventListener('visibilitychange', () => {
    if (!ctx || !started) return;
    if (document.hidden) ctx.suspend();
    else if (enabled) ctx.resume();
  });

  return {
    unlock, toggle, setTrack, setVolume, setMusicVolume, sfx,
    isOn: () => enabled,
    isStarted: () => started,
    volume: () => volume,
    musicVolume: () => musicVol
  };
})();

function updateMusicBtn() {
  const b = $('music-btn');
  b.textContent = Sound.isOn() && Sound.volume() > 0 ? '🎵' : '🔇';
  b.title = t('musicTip');
  $('vol-label').title = t('volTip');
  $('music-vol-label').title = t('musicVolTip');
  const mv = Math.round(Sound.musicVolume() * 100);
  $('music-vol').value = mv;
  $('music-vol-v').textContent = mv;
  const mute = $('melody-mute');
  mute.textContent = mv === 0 ? t('melodyOn') : t('melodyOff');
  mute.classList.toggle('on', mv === 0);
}

// Mélodie : curseur dédié + bouton « Mélodie à 0 » (mémorise le volume précédent)
let melodyBefore = parseFloat(store.get('musicVolBefore', '0.9')) || 0.9;
$('music-vol').addEventListener('input', (e) => {
  if (!Sound.isStarted()) Sound.unlock();
  Sound.setMusicVolume(Number(e.target.value) / 100);
  updateMusicBtn();
});
$('melody-mute').addEventListener('click', () => {
  if (!Sound.isStarted()) Sound.unlock();
  const cur = Sound.musicVolume();
  if (cur > 0) {
    melodyBefore = cur;
    store.set('musicVolBefore', cur);
    Sound.setMusicVolume(0);
  } else {
    Sound.setMusicVolume(melodyBefore > 0 ? melodyBefore : 0.9);
  }
  updateMusicBtn();
});

// Choisit la piste selon ce qui se passe à l'écran
function refreshTrack() {
  const games = $('tab-games').classList.contains('active');
  let tr = games ? 'arcade' : 'lab';
  if (analyzing) tr = 'tension';
  else if (games && ghost.running) tr = 'ghost';
  else if (games && (brew.phase === 'challenge' || mon.running)) tr = 'tension';
  Sound.setTrack(tr);
}

// Les navigateurs exigent un geste utilisateur avant de jouer du son
['pointerdown', 'keydown'].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    if (e.target && e.target.closest && e.target.closest('.audio-ctrl')) return;
    Sound.unlock();
  }, { once: false });
});
$('music-btn').addEventListener('click', () => { Sound.toggle(); updateMusicBtn(); });
$('vol').value = Math.round(Sound.volume() * 100);
$('vol').addEventListener('input', (e) => {
  if (!Sound.isStarted()) Sound.unlock();
  Sound.setVolume(Number(e.target.value) / 100);
  updateMusicBtn();
});

/* =========================================================
   MODE PYTHON : détection d'erreurs par heuristiques
   ========================================================= */
const PY_KEYWORDS = new Set(('and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield True False None match case ' +
  // mots JavaScript déjà signalés par ailleurs
  'null true false undefined function var let const').split(' '));
const PY_BUILTINS = new Set(('print len range int str float list dict set tuple bool input open sum min max abs sorted reversed enumerate zip map filter any all isinstance type id round pow divmod chr ord hex bin oct format repr iter next object super property staticmethod classmethod ' +
  'Exception ValueError TypeError KeyError IndexError NameError ZeroDivisionError AttributeError ImportError ModuleNotFoundError OSError IOError RuntimeError StopIteration NotImplementedError KeyboardInterrupt FileNotFoundError AssertionError ArithmeticError LookupError BaseException TimeoutError PermissionError UnicodeDecodeError ' +
  '__name__ __file__ __doc__ callable dir vars globals locals hasattr getattr setattr delattr bytes bytearray frozenset complex slice exit quit help eval exec compile hash issubclass memoryview NotImplemented Ellipsis self cls _ ascii breakpoint').split(' '));
const PY_WARN = new Set(['eqNone', 'bareExcept', 'mutableDefault', 'semicolon', 'infiniteLoop', 'strPlusInt', 'undefinedName',
  'todo', 'evalUse', 'jsInfinite', 'nestedLoops']);
const PY_BLOCK = ['if', 'elif', 'else', 'for', 'while', 'def', 'class', 'try', 'except', 'finally', 'with'];

const PYMSG = {
  fr: {
    missingColon: (k) => `Il manque un « : » après « ${k} ». Python attend ses deux-points comme un chat attend sa gamelle.`,
    expectedIndent: (l) => `Bloc vide : une indentation était attendue après le « : » de la ligne ${l}. Le vide existentiel n'est pas supporté.`,
    unexpectedIndent: () => 'Indentation inattendue (IndentationError) : cette ligne a pris un étage sans ascenseur.',
    badDedent: () => "Désindentation incohérente : ce niveau ne correspond à aucun bloc ouvert.",
    mixedIndent: () => 'Tabulations et espaces mélangés (TabError). Le patient hésite entre deux religions.',
    unclosedString: () => 'Chaîne de caractères jamais refermée : il manque un guillemet, le texte part à l\'aventure.',
    strayBracket: (c) => `Symbole fermant « ${c} » orphelin, sans ouvrant correspondant.`,
    bracketMismatch: (a) => `Parenthèses mal assorties : « ${a.open} » refermée par « ${a.close} ». Un mariage forcé.`,
    unclosedBracket: (c) => `Le « ${c} » ouvert ici n'est jamais refermé.`,
    print2: () => "print sans parenthèses : c'est du Python 2. Écris print(...).",
    assignInCond: () => 'Un seul « = » dans une condition : c\'est une affectation. Utilise « == » pour comparer.',
    elseIf: () => "« else if » n'existe pas en Python. Écris « elif ».",
    incr: () => "« ++ » et « -- » n'existent pas en Python. Écris x += 1.",
    jsOps: () => 'Opérateurs JavaScript détectés (&&, ||, !). En Python : and, or, not.',
    jsComment: () => "« // » n'est pas un commentaire en Python. Utilise « # ».",
    jsKeyword: (k) => `« ${k} » est du JavaScript. En Python : def pour une fonction, et on affecte sans mot-clé.`,
    jsLiterals: (w) => `« ${w} » n'existe pas en Python (NameError). Utilise None, True ou False.`,
    eqNone: () => 'Compare avec None via « is None » plutôt que « == None ».',
    bareExcept: () => "« except: » nu attrape tout, même Ctrl+C. Précise l'exception.",
    mutableDefault: () => 'Valeur par défaut mutable ([] ou {}) : elle est partagée entre tous les appels. Utilise None.',
    semicolon: () => 'Point-virgule en fin de ligne : inutile en Python. Le patient a un tic de JavaScript ou de C.',
    divZero: () => 'Division par zéro garantie (ZeroDivisionError). Même le Pr Frankenstein ne peut pas ressusciter ça.',
    infiniteLoop: () => '« while True » sans break ni return : ce patient ne mourra jamais, et c\'est un problème.',
    strPlusInt: () => 'Addition texte + nombre (TypeError). Convertis avec str() ou utilise une f-string.',
    undefinedName: (n) => `Nom « ${n} » jamais défini : NameError probable (faute de frappe ? import manquant ?).`,
    unclosedComment: () => 'Commentaire « /* » jamais refermé par « */ » : tout le reste du code est enterré vivant.',
    todo: () => 'TODO ou FIXME trouvé : une promesse que personne ne tiendra.',
    evalUse: () => "eval() détecté : tu invites un inconnu à exécuter n'importe quoi chez toi. À éviter.",
    jsInfinite: () => '« while (true) » ou « for (;;) » sans break ni return : boucle éternelle garantie.',
    nestedLoops: () => 'Trois boucles imbriquées : la complexité explose, ton processeur prie.'
  },
  en: {
    missingColon: (k) => `Missing « : » after « ${k} ». Python waits for its colon like a cat waits for its bowl.`,
    expectedIndent: (l) => `Empty block: an indented line was expected after the « : » on line ${l}. Existential emptiness is not supported.`,
    unexpectedIndent: () => 'Unexpected indent (IndentationError): this line took a floor without an elevator.',
    badDedent: () => 'Inconsistent dedent: this level matches no open block.',
    mixedIndent: () => 'Tabs and spaces mixed (TabError). The patient cannot choose between two religions.',
    unclosedString: () => 'String never closed: a quote is missing and the text wanders off.',
    strayBracket: (c) => `Stray closing symbol « ${c} » with no matching opener.`,
    bracketMismatch: (a) => `Mismatched brackets: « ${a.open} » closed by « ${a.close} ». A forced marriage.`,
    unclosedBracket: (c) => `The « ${c} » opened here is never closed.`,
    print2: () => 'print without parentheses: that is Python 2. Write print(...).',
    assignInCond: () => 'A single « = » in a condition is an assignment. Use « == » to compare.',
    elseIf: () => '« else if » does not exist in Python. Write « elif ».',
    incr: () => '« ++ » and « -- » do not exist in Python. Write x += 1.',
    jsOps: () => 'JavaScript operators detected (&&, ||, !). In Python: and, or, not.',
    jsComment: () => '« // » is not a comment in Python. Use « # ».',
    jsKeyword: (k) => `« ${k} » is JavaScript. In Python: def for a function, and you assign without a keyword.`,
    jsLiterals: (w) => `« ${w} » does not exist in Python (NameError). Use None, True or False.`,
    eqNone: () => 'Compare with None using « is None » rather than « == None ».',
    bareExcept: () => 'A bare « except: » catches everything, even Ctrl+C. Name the exception.',
    mutableDefault: () => 'Mutable default value ([] or {}): it is shared across all calls. Use None.',
    semicolon: () => 'Trailing semicolon: useless in Python. The patient has a JavaScript or C tic.',
    divZero: () => 'Guaranteed division by zero (ZeroDivisionError). Not even Prof. Frankenstein can resurrect that.',
    infiniteLoop: () => '« while True » with no break or return: this patient will never die, and that is a problem.',
    strPlusInt: () => 'Adding text + number (TypeError). Convert with str() or use an f-string.',
    undefinedName: (n) => `Name « ${n} » is never defined: probable NameError (typo? missing import?).`,
    unclosedComment: () => 'Comment « /* » never closed with « */ »: the rest of the code is buried alive.',
    todo: () => 'TODO or FIXME found: a promise nobody will keep.',
    evalUse: () => 'eval() detected: you let a stranger run anything in your house. Avoid it.',
    jsInfinite: () => '« while (true) » or « for (;;) » with no break or return: eternal loop guaranteed.',
    nestedLoops: () => 'Three nested loops: complexity explodes, your CPU prays.'
  }
};

// Premier « = » d'affectation au niveau 0 (ignore ==, !=, <=, >=, :=)
function findAssign(s) {
  let d = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ('([{'.includes(c)) d++;
    else if (')]}'.includes(c)) d = Math.max(0, d - 1);
    else if (c === '=' && d === 0) {
      if (s[i + 1] === '=') { i++; continue; }
      const p = i > 0 ? s[i - 1] : '';
      if (p && '=!<>:'.includes(p)) continue;
      return i;
    }
  }
  return -1;
}

// Texte avant le premier « : » au niveau 0 (l'en-tête d'un bloc)
function headBeforeColon(s) {
  let d = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ('([{'.includes(c)) d++;
    else if (')]}'.includes(c)) d = Math.max(0, d - 1);
    else if (c === ':' && d === 0) return s.slice(0, i);
  }
  return s;
}

const identsOf = (s) => s.match(/[A-Za-z_]\w*/g) || [];

function lintPython(src) {
  const errs = [];
  const add = (line, code, arg) => errs.push({ line, code, arg, sev: PY_WARN.has(code) ? 'warn' : 'error' });
  const raw = src.replace(/\r\n?/g, '\n').split('\n');
  const logical = [];
  const stack = [];
  const closers = { ')': '(', ']': '[', '}': '{' };
  let triple = null, tabLine = 0, spaceIndent = false;

  // 1. Découpage : on neutralise chaînes et commentaires, on suit les parenthèses
  raw.forEach((line, idx) => {
    const n = idx + 1;
    const continuation = stack.length > 0 || triple !== null;
    const trimmed = line.trim();
    let out = '', i = 0, str = null;
    while (i < line.length) {
      const c = line[i];
      if (triple) {
        if (line.startsWith(triple, i)) { triple = null; i += 3; out += '   '; } else { i++; out += ' '; }
        continue;
      }
      if (str) {
        if (c === '\\') { i += 2; out += '  '; continue; }
        if (c === str) { str = null; out += c; } else out += ' ';
        i++;
        continue;
      }
      if (c === '#') break;
      if (c === '"' || c === "'") {
        if (line.startsWith(c.repeat(3), i)) { triple = c.repeat(3); i += 3; out += '   '; continue; }
        str = c; out += c; i++;
        continue;
      }
      if ('([{'.includes(c)) stack.push({ ch: c, line: n });
      else if (')]}'.includes(c)) {
        const top = stack.pop();
        if (!top) add(n, 'strayBracket', c);
        else if (top.ch !== closers[c]) {
          add(n, 'bracketMismatch', { open: top.ch, close: c });
          // Récupération : si l'ouvrant juste dessous correspond, on le ferme aussi
          if (stack.length && stack[stack.length - 1].ch === closers[c]) stack.pop();
        }
      }
      out += c; i++;
    }
    if (str) add(n, 'unclosedString');

    if (continuation) {
      if (logical.length) logical[logical.length - 1].code += ' ' + out.trim();
    } else if (trimmed && !trimmed.startsWith('#')) {
      const lead = line.match(/^[ \t]*/)[0];
      if (lead.includes('\t') && !tabLine) tabLine = n;
      if (lead.includes(' ')) spaceIndent = true;
      logical.push({ n, indent: lead.replace(/\t/g, '    ').length, code: out.trim() });
    }
  });
  if (triple) add(raw.length, 'unclosedString');
  if (stack.length) add(stack[0].line, 'unclosedBracket', stack[0].ch);
  if (tabLine && spaceIndent) add(tabLine, 'mixedIndent');

  // 2. Structure et motifs ligne par ligne
  const levels = [0];
  let prev = null;
  const dedent = (indent, n) => {
    while (levels.length > 1 && levels[levels.length - 1] > indent) levels.pop();
    if (levels[levels.length - 1] !== indent) { add(n, 'badDedent'); levels.push(indent); }
  };

  logical.forEach((L, k) => {
    const { n, indent, code } = L;

    if (!prev) {
      if (indent > 0) { add(n, 'unexpectedIndent'); levels.push(indent); }
    } else if (prev.opens) {
      if (indent <= prev.indent) {
        add(n, 'expectedIndent', prev.n);
        if (indent < prev.indent) dedent(indent, n);
      } else levels.push(indent);
    } else if (indent > prev.indent) {
      add(n, 'unexpectedIndent'); levels.push(indent);
    } else if (indent < prev.indent) dedent(indent, n);

    const kw = (code.match(/^[A-Za-z_]+/) || [''])[0];

    if (PY_BLOCK.includes(kw) && !code.includes(':')) add(n, 'missingColon', kw);
    if (/^else\s+if\b/.test(code)) add(n, 'elseIf');
    if (/^print\s+[^\s(=]/.test(code)) add(n, 'print2');
    if (/^(if|elif|while)\b/.test(code) && findAssign(headBeforeColon(code)) >= 0) add(n, 'assignInCond');
    if (/\w\s*(\+\+|--)\s*(?:$|[;)\],])/.test(code)) add(n, 'incr');
    if (/&&|\|\||!(?!=)/.test(code)) add(n, 'jsOps');
    if (/^\/\//.test(code)) add(n, 'jsComment');
    const jk = code.match(/^(function|var|let|const)\s/);
    if (jk) add(n, 'jsKeyword', jk[1]);
    const jl = code.match(/\b(null|true|false|undefined)\b/);
    if (jl) add(n, 'jsLiterals', jl[1]);
    if (/[=!]=\s*None\b/.test(code)) add(n, 'eqNone');
    if (/^except\s*:/.test(code)) add(n, 'bareExcept');
    if (/^def\b.*=\s*(\[\]|\{\}|set\(\))/.test(code)) add(n, 'mutableDefault');
    if (/;\s*$/.test(code)) add(n, 'semicolon');
    if (/\/\/?\s*0(?![\w.])/.test(code)) add(n, 'divZero');
    if (/["']\s*\+\s*\d/.test(code) || /\d\s*\+\s*["']/.test(code)) add(n, 'strPlusInt');

    if (/^while\s+(True|1)\s*:/.test(code)) {
      let exits = false;
      for (let j = k + 1; j < logical.length && logical[j].indent > indent; j++) {
        if (/\b(break|return|raise|exit|quit)\b/.test(logical[j].code)) { exits = true; break; }
      }
      if (!exits) add(n, 'infiniteLoop');
    }

    // Un en-tête de bloc sans « : » ouvre quand même un bloc (évite une 2e erreur en cascade)
    prev = { n, indent, opens: code.endsWith(':') || (PY_BLOCK.includes(kw) && !code.includes(':')) };
  });
  if (prev && prev.opens) add(prev.n, 'expectedIndent', prev.n);

  // 3. Noms jamais définis (NameError probable)
  const defined = new Set();
  let star = false;
  logical.forEach(({ code }) => {
    let m;
    const isCond = /^(if|elif|while)\b/.test(code);
    if ((m = code.match(/^(?:async\s+)?def\s+(\w+)\s*\(([^)]*)/))) { defined.add(m[1]); identsOf(m[2]).forEach((x) => defined.add(x)); }
    if ((m = code.match(/^class\s+(\w+)/))) defined.add(m[1]);
    if ((m = code.match(/^import\s+(.+)$/))) {
      m[1].split(',').forEach((p) => {
        const a = p.trim().split(/\s+as\s+/);
        const nm = (a[1] || a[0].split('.')[0]).trim();
        if (nm) defined.add(nm);
      });
    }
    if ((m = code.match(/^from\s+\S+\s+import\s+(.+)$/))) {
      const body = m[1].replace(/[()]/g, '').trim();
      if (body === '*') star = true;
      else body.split(',').forEach((p) => {
        const a = p.trim().split(/\s+as\s+/);
        const nm = (a[1] || a[0]).trim();
        if (nm) defined.add(nm);
      });
    }
    for (const mm of code.matchAll(/\bfor\s+(.+?)\s+in\b/g)) identsOf(mm[1]).forEach((x) => defined.add(x));
    for (const mm of code.matchAll(/\bas\s+(\w+)/g)) defined.add(mm[1]);
    for (const mm of code.matchAll(/\blambda\b([^:]*):/g)) identsOf(mm[1]).forEach((x) => defined.add(x));
    if ((m = code.match(/^(?:global|nonlocal)\s+(.+)$/))) identsOf(m[1]).forEach((x) => defined.add(x));
    if (!isCond) {
      for (const mm of code.matchAll(/([A-Za-z_]\w*)\s*=(?!=)/g)) defined.add(mm[1]);
      const at = findAssign(code);
      if (at > 0) identsOf(code.slice(0, at)).forEach((x) => defined.add(x));
    }
  });

  if (!star) {
    const seen = new Set();
    logical.forEach(({ n, code }) => {
      if (/^(import|from|global|nonlocal)\b/.test(code)) return;
      const re = /[A-Za-z_]\w*/g;
      let m;
      while ((m = re.exec(code))) {
        const name = m[0];
        const before = code[m.index - 1];
        if (before && /[\w.]/.test(before)) continue;
        if (PY_KEYWORDS.has(name) || PY_BUILTINS.has(name) || defined.has(name) || seen.has(name)) continue;
        seen.add(name);
        add(n, 'undefinedName', name);
      }
    });
  }

  // 4. Dédoublonnage, tri par ligne, plafond
  const uniq = [];
  const keys = new Set();
  errs.forEach((e) => {
    const key = e.line + ':' + e.code + ':' + JSON.stringify(e.arg);
    if (!keys.has(key)) { keys.add(key); uniq.push(e); }
  });
  uniq.sort((a, b) => a.line - b.line);
  return uniq.slice(0, 12);
}

/* =========================================================
   JEU 3 : ATTRAPE-FANTÔMES
   ========================================================= */
const GHOST_TIME = 25;
const GHOST_TYPES = [
  { e: '👻', pts: 10, speed: 70, w: 6 },
  { e: '🦇', pts: 20, speed: 170, w: 3 },
  { e: '🌟', pts: 50, speed: 230, w: 1 },
  { e: '🎃', pts: -15, speed: 80, w: 3, bad: true }
];
const GHOST_SIZE = 46;
const GHOST_LIFE = 4500;
const arena = $('ghost-arena');
const ghost = { running: false, score: 0, combo: 0, time: GHOST_TIME, list: [], raf: 0, last: 0, spawn: null, tick: null, lastResult: false };

function weightedGhost() {
  const total = GHOST_TYPES.reduce((s, g) => s + g.w, 0);
  let r = Math.random() * total;
  for (const g of GHOST_TYPES) { r -= g.w; if (r <= 0) return g; }
  return GHOST_TYPES[0];
}

function ghostHud() {
  $('ghost-score').textContent = ghost.score;
  $('ghost-combo').textContent = ghost.combo;
  $('ghost-time').textContent = ghost.time;
}

function spawnGhost() {
  if (!ghost.running) return;
  if (ghost.list.length < 8) {
    const T = weightedGhost();
    const W = arena.clientWidth, H = arena.clientHeight;
    const el = document.createElement('div');
    el.className = 'ghost' + (T.bad ? ' bad' : '');
    const sp = document.createElement('span');
    sp.textContent = T.e;
    el.appendChild(sp);
    const ang = Math.random() * Math.PI * 2;
    const spd = T.speed * (0.7 + Math.random() * 0.6);
    const g = {
      el, T,
      x: rand(0, Math.max(0, W - GHOST_SIZE)),
      y: rand(0, Math.max(0, H - GHOST_SIZE - 30)),
      vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      born: performance.now(), phase: Math.random() * 6.28
    };
    el.style.transform = `translate(${g.x}px, ${g.y}px)`;
    arena.appendChild(el);
    ghost.list.push(g);
  }
  ghost.spawn = setTimeout(spawnGhost, ghost.time <= 12 ? rand(350, 700) : rand(600, 1000));
}

function ghostFrame(ts) {
  if (!ghost.running) return;
  const dt = Math.min(0.05, (ts - ghost.last) / 1000 || 0);
  ghost.last = ts;
  const W = arena.clientWidth, H = arena.clientHeight;
  const now = performance.now();
  for (let i = ghost.list.length - 1; i >= 0; i--) {
    const g = ghost.list[i];
    const age = now - g.born;
    if (age > GHOST_LIFE) { g.el.remove(); ghost.list.splice(i, 1); continue; }
    g.x += g.vx * dt; g.y += g.vy * dt;
    if (g.x < 0) { g.x = 0; g.vx = Math.abs(g.vx); }
    if (g.x > W - GHOST_SIZE) { g.x = W - GHOST_SIZE; g.vx = -Math.abs(g.vx); }
    if (g.y < 0) { g.y = 0; g.vy = Math.abs(g.vy); }
    if (g.y > H - GHOST_SIZE) { g.y = H - GHOST_SIZE; g.vy = -Math.abs(g.vy); }
    const wob = Math.sin(age / 250 + g.phase) * 6;
    g.el.style.transform = `translate(${g.x}px, ${g.y + wob}px)`;
    g.el.style.opacity = age > GHOST_LIFE - 700 ? String((GHOST_LIFE - age) / 700) : '1';
  }
  ghost.raf = requestAnimationFrame(ghostFrame);
}

function ghostBeam(px, py) {
  const W = arena.clientWidth, H = arena.clientHeight;
  const x0 = W / 2, y0 = H - 14;
  const b = document.createElement('div');
  b.className = 'beam';
  b.style.left = x0 + 'px';
  b.style.top = y0 + 'px';
  b.style.width = Math.hypot(px - x0, py - y0) + 'px';
  b.style.transform = `rotate(${Math.atan2(py - y0, px - x0)}rad)`;
  arena.appendChild(b);
  setTimeout(() => b.remove(), 220);
}

function ghostPopup(px, py, text, neg) {
  const p = document.createElement('div');
  p.className = 'popup' + (neg ? ' neg' : '');
  p.textContent = text;
  p.style.left = Math.max(0, px - 14) + 'px';
  p.style.top = Math.max(0, py - 14) + 'px';
  arena.appendChild(p);
  setTimeout(() => p.remove(), 720);
}

arena.addEventListener('pointerdown', (e) => {
  if (!ghost.running) return;
  const rect = arena.getBoundingClientRect();
  const px = e.clientX - rect.left, py = e.clientY - rect.top;
  ghostBeam(px, py);
  const el = e.target.closest ? e.target.closest('.ghost') : null;
  const idx = el ? ghost.list.findIndex((g) => g.el === el) : -1;
  if (idx < 0) {
    ghost.combo = 0;
    Sound.sfx('zap');
    ghostHud();
    return;
  }
  const g = ghost.list.splice(idx, 1)[0];
  g.el.classList.add('caught');
  setTimeout(() => g.el.remove(), 280);
  if (g.T.bad) {
    ghost.score = Math.max(0, ghost.score + g.T.pts);
    ghost.combo = 0;
    ghostPopup(px, py, String(g.T.pts), true);
    Sound.sfx('bad');
  } else {
    ghost.combo++;
    const gain = g.T.pts * (ghost.combo >= 5 ? 2 : 1);
    ghost.score += gain;
    ghostPopup(px, py, '+' + gain + (ghost.combo >= 5 ? ' x2' : ''), false);
    Sound.sfx('ghost');
  }
  ghostHud();
});

function startGhost() {
  stopGhost(false);
  Object.assign(ghost, { running: true, score: 0, combo: 0, time: GHOST_TIME, list: [], last: performance.now() });
  arena.textContent = '';
  arena.classList.add('live');
  $('ghost-result').textContent = '';
  $('ghost-start').disabled = true;
  ghostHud();
  ghost.tick = setInterval(() => {
    ghost.time--;
    ghostHud();
    if (ghost.time <= 0) stopGhost(true);
  }, 1000);
  spawnGhost();
  ghost.raf = requestAnimationFrame(ghostFrame);
  refreshTrack();
}

function stopGhost(finished) {
  if (!ghost.running) return;
  ghost.running = false;
  clearInterval(ghost.tick);
  clearTimeout(ghost.spawn);
  cancelAnimationFrame(ghost.raf);
  ghost.list = [];
  arena.textContent = '';
  arena.classList.remove('live');
  $('ghost-start').disabled = false;
  $('ghost-start').textContent = t('replay');
  if (finished) {
    const isBest = ghost.score > bestGhost;
    if (isBest) { bestGhost = ghost.score; store.set('bestGhost', bestGhost); }
    addGlobal(ghost.score);
    Sound.sfx('fanfare');
    $('ghost-result').textContent = t('ghostEnd')(ghost.score, isBest);
    ghost.lastResult = true;
  }
  refreshTrack();
}

$('ghost-start').addEventListener('click', startGhost);

/* =========================================================
   EFFETS MAGIQUES (particules via Web Animations API)
   ========================================================= */
const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lance des particules depuis (x, y) dans un conteneur positionné
function fxBurst(container, x, y, o) {
  if (!container || typeof container.animate !== 'function') return;
  const count = REDUCED_MOTION ? Math.min(6, o.count) : o.count;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'fx-p';
    const ch = o.chars ? pick(o.chars) : '';
    p.textContent = ch;
    if (!ch) {
      const size = rand(4, o.size || 9);
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.background = pick(o.colors);
      p.style.boxShadow = '0 0 8px ' + p.style.background;
    } else {
      p.style.fontSize = rand(12, o.font || 22) + 'px';
    }
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    container.appendChild(p);
    const ang = o.up ? (-Math.PI / 2 + (Math.random() - 0.5) * (o.cone || 1.4)) : Math.random() * Math.PI * 2;
    const dist = rand(o.min || 30, o.max || 110);
    const dx = Math.cos(ang) * dist;
    const dy = Math.sin(ang) * dist - (o.lift || 0);
    const dur = rand(o.dur ? o.dur * 0.7 : 600, o.dur || 1100);
    const anim = p.animate([
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${o.endScale || 0.2}) rotate(${rand(-180, 180)}deg)`, opacity: 0 }
    ], { duration: dur, easing: 'cubic-bezier(.2,.7,.3,1)', delay: rand(0, o.stagger || 0) });
    anim.onfinish = () => p.remove();
    setTimeout(() => p.remove(), dur + (o.stagger || 0) + 200); // filet de sécurité
  }
}

/* =========================================================
   JEU 4 : LA POTION DU SAVANT FOU
   ========================================================= */
const INGREDIENTS = [
  { id: 'toad', e: '🐸', c: '#39ff14', fr: 'Bave de crapaud', en: 'Toad slime' },
  { id: 'bat', e: '🦇', c: '#b026ff', fr: 'Aile de chauve-souris', en: 'Bat wing' },
  { id: 'spider', e: '🕸️', c: '#9aa0b5', fr: "Toile d'araignée", en: 'Spider web' },
  { id: 'eye', e: '👁️', c: '#ff2d55', fr: 'Œil de cyclope', en: 'Cyclops eye' },
  { id: 'shroom', e: '🍄', c: '#ff8a00', fr: 'Champignon lunaire', en: 'Moon mushroom' },
  { id: 'snake', e: '🐍', c: '#c6ff00', fr: 'Écaille de Python', en: 'Python scale' },
  { id: 'bolt', e: '⚡', c: '#ffe600', fr: 'Éclair en bouteille', en: 'Bottled lightning' },
  { id: 'skull', e: '💀', c: '#e8e8ff', fr: 'Poussière de crâne', en: 'Skull dust' }
];
const BREW_NAMES = [
  { fr: 'Élixir de Résurrection', en: 'Resurrection Elixir' },
  { fr: 'Philtre Anti-Bug', en: 'Anti-Bug Philtre' },
  { fr: 'Sérum de Compilation Éternelle', en: 'Eternal Compilation Serum' },
  { fr: "Potion d'Indentation Parfaite", en: 'Perfect Indentation Potion' },
  { fr: 'Breuvage du Debug Instantané', en: 'Instant Debug Brew' },
  { fr: 'Tonique du Dr Frankenstein', en: "Dr Frankenstein's Tonic" }
];
// Codes Python simples avec UNE erreur (corrigeable en moins de 10 s)
const BREW_CHALLENGES = [
  { code: 'print("Bonjour"', fix: ['print("Bonjour")'],
    hint: { fr: 'Il manque une parenthèse fermante.', en: 'A closing parenthesis is missing.' } },
  { code: 'x = 7\nif x > 5\n    print("Grand")', fix: ['x = 7\nif x > 5:\n    print("Grand")'],
    hint: { fr: 'Il manque les deux-points « : » après le if.', en: 'The colon « : » is missing after the if.' } },
  { code: 'pritn("Salut")', fix: ['print("Salut")'],
    hint: { fr: 'Le mot print est mal écrit.', en: 'The word print is misspelled.' } },
  { code: 'nom = "Igor\nprint(nom)', fix: ['nom = "Igor"\nprint(nom)'],
    hint: { fr: "Un texte entre guillemets n'est pas refermé.", en: 'A quoted string is not closed.' } },
  { code: 'for i in range(3)\n    print(i)', fix: ['for i in range(3):\n    print(i)'],
    hint: { fr: 'Il manque « : » à la fin du for.', en: '« : » is missing at the end of the for.' } },
  { code: 'def crier():\nprint("BOUH")', fix: ['def crier():\n    print("BOUH")'],
    hint: { fr: 'La ligne dans la fonction doit être indentée (espaces au début).', en: 'The line inside the function must be indented (spaces at the start).' } },
  { code: 'age = 18\nif age = 18:\n    print("Majeur")', fix: ['age = 18\nif age == 18:\n    print("Majeur")'],
    hint: { fr: 'Pour comparer, il faut « == ».', en: 'To compare, use « == ».' } },
  { code: 'print "Frankenstein"', fix: ['print("Frankenstein")'],
    hint: { fr: 'En Python 3, print a besoin de parenthèses.', en: 'In Python 3, print needs parentheses.' } },
  { code: 'liste = [1, 2, 3\nprint(liste)', fix: ['liste = [1, 2, 3]\nprint(liste)'],
    hint: { fr: 'Il manque un crochet fermant « ] ».', en: 'A closing bracket « ] » is missing.' } },
  { code: 'def monstre()\n    return "vivant"', fix: ['def monstre():\n    return "vivant"'],
    hint: { fr: 'Il manque « : » après la définition de la fonction.', en: '« : » is missing after the function definition.' } },
  { code: 'while True\n    break', fix: ['while True:\n    break'],
    hint: { fr: 'Il manque « : » après le while.', en: '« : » is missing after the while.' } },
  { code: 'x = 10\nif x > 5:\nprint("Gros cerveau")', fix: ['x = 10\nif x > 5:\n    print("Gros cerveau")'],
    hint: { fr: 'La ligne sous le if doit être indentée.', en: 'The line under the if must be indented.' } }
];
const BREW_TIME = 10000;

const brew = { phase: 'pick', picks: [], ch: -1, nameIdx: 0, t0: 0, timer: null, stirT: null, startT: null, rounds: 0, result: null, msg: 'pick' };

// Normalise : lignes vides ignorées, indentation réduite à « indenté ou non », espaces ignorés, ' = "
function normalizeCode(s) {
  return String(s).replace(/\r/g, '').replace(/\t/g, '    ').split('\n')
    .filter((l) => l.trim())
    .map((l) => (/^\s/.test(l) ? '>' : '') + l.trim().replace(/\s+/g, '').replace(/'/g, '"'))
    .join('\n');
}

function brewColor() {
  const cols = brew.picks.map((id) => INGREDIENTS.find((x) => x.id === id).c);
  if (!cols.length) return '#241640';
  if (cols.length === 1) return cols[0];
  return `linear-gradient(120deg, ${cols.join(', ')})`;
}

function brewStageXY(el) {
  const s = $('brew-stage').getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
}

function stirWand() {
  const wand = $('wand');
  wand.classList.remove('stir');
  void wand.offsetWidth;
  wand.classList.add('stir');
  // Traînée d'étincelles au bout de la baguette pendant qu'elle remue
  let n = 0;
  const iv = setInterval(() => {
    n++;
    const tip = $('wand-tip');
    if (tip) {
      const p = brewStageXY(tip);
      fxBurst($('brew-fx'), p.x, p.y, { count: 3, colors: ['#fff', '#ffe600', '#b026ff', '#39ff14'], min: 8, max: 30, dur: 700, size: 6 });
    }
    if (n >= 16) clearInterval(iv);
  }, 75);
}

function addIngredient(id, btn) {
  if (brew.phase !== 'pick' || brew.picks.length >= 3 || brew.picks.includes(id)) return;
  brew.picks.push(id);
  const ing = INGREDIENTS.find((x) => x.id === id);
  Sound.sfx('click');

  // L'ingrédient vole jusqu'au chaudron
  const pot = $('pot');
  const from = btn.getBoundingClientRect();
  const to = pot.getBoundingClientRect();
  const fly = document.createElement('div');
  fly.className = 'fly-ingredient';
  fly.textContent = ing.e;
  fly.style.left = (from.left + from.width / 2) + 'px';
  fly.style.top = (from.top + from.height / 2) + 'px';
  document.body.appendChild(fly);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height * 0.25 - (from.top + from.height / 2);
  const land = () => {
    fly.remove();
    const p = brewStageXY(pot);
    fxBurst($('brew-fx'), p.x, p.y - 30, { count: 18, colors: [ing.c, '#fff'], min: 20, max: 80, up: true, cone: 2.2, dur: 900 });
    Sound.sfx('ghost');
    renderBrew();
  };
  if (typeof fly.animate === 'function' && !REDUCED_MOTION) {
    const a = fly.animate([
      { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)' },
      { transform: `translate(calc(-50% + ${dx / 2}px), calc(-50% + ${dy / 2 - 90}px)) scale(1.4) rotate(200deg)` },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.4) rotate(360deg)`, opacity: 0.7 }
    ], { duration: 750, easing: 'ease-in' });
    a.onfinish = land;
  } else {
    land();
  }
  stirWand();
  brew.msg = 'stir';
  renderBrew();

  if (brew.picks.length === 3) {
    brew.phase = 'stir';
    brew.msg = 'charging';
    renderBrew();
    brew.startT = setTimeout(startBrewChallenge, 1500);
  }
}

function startBrewChallenge() {
  if (brew.phase !== 'stir') return;
  const sum = brew.picks.reduce((s, id) => s + INGREDIENTS.findIndex((x) => x.id === id), 0);
  brew.ch = (sum + brew.rounds * 5) % BREW_CHALLENGES.length;
  brew.nameIdx = (sum + brew.rounds) % BREW_NAMES.length;
  brew.rounds++;
  brew.phase = 'challenge';
  brew.msg = 'challenge';
  brew.t0 = performance.now();
  const code = $('brew-code');
  code.value = BREW_CHALLENGES[brew.ch].code;
  $('brew-challenge').classList.remove('hidden');
  $('brew-stage').classList.add('charged');
  renderBrew();
  code.focus();
  clearInterval(brew.timer);
  brew.timer = setInterval(brewTick, 100);
  refreshTrack();
}

function brewTick() {
  if (brew.phase !== 'challenge') { clearInterval(brew.timer); return; }
  const left = Math.max(0, BREW_TIME - (performance.now() - brew.t0));
  $('brew-time').textContent = Math.ceil(left / 1000);
  $('brew-bar').style.width = (left / BREW_TIME * 100) + '%';
  $('brew-bar').classList.toggle('low', left < 3000);
  if (left <= 0) explodeBrew();
}

function checkBrew(fromButton) {
  if (brew.phase !== 'challenge') return;
  const ok = BREW_CHALLENGES[brew.ch].fix.some((f) => normalizeCode(f) === normalizeCode($('brew-code').value));
  if (ok) { winBrew(); return; }
  if (fromButton) {
    const c = $('brew-code');
    c.classList.remove('nope');
    void c.offsetWidth;
    c.classList.add('nope');
    Sound.sfx('bad');
  }
}

function endBrewCommon() {
  clearInterval(brew.timer);
  brew.phase = 'done';
  $('brew-code').blur();
  $('brew-stage').classList.remove('charged');
  refreshTrack();
}

function winBrew() {
  const left = Math.max(0, BREW_TIME - (performance.now() - brew.t0));
  endBrewCommon();
  const score = 50 + Math.ceil(left / 1000) * 10;
  const isBest = score > bestPotion;
  if (isBest) { bestPotion = score; store.set('bestPotion', bestPotion); }
  addGlobal(score);
  brew.result = { win: true, score, isBest, nameIdx: brew.nameIdx };
  brew.msg = 'win';

  const stage = $('brew-stage');
  stage.classList.add('success');
  const p = brewStageXY($('pot'));
  fxBurst($('brew-fx'), p.x, p.y - 20, { count: 34, chars: ['✨', '⭐', '🌟', '✦'], min: 60, max: 170, up: true, cone: 2.6, dur: 1600, lift: 40, stagger: 300 });
  fxBurst($('brew-fx'), p.x, p.y - 10, { count: 30, colors: ['#ffe600', '#fff', '#39ff14', '#b026ff'], min: 40, max: 140, dur: 1200 });
  const bottle = document.createElement('div');
  bottle.className = 'brew-bottle';
  bottle.textContent = '🧪';
  $('brew-fx').appendChild(bottle);
  Sound.sfx('fanfare');
  renderBrew();
}

function explodeBrew() {
  endBrewCommon();
  brew.result = { win: false, ch: brew.ch };
  brew.msg = 'boom';
  const stage = $('brew-stage');
  stage.classList.add('boom');
  const p = brewStageXY($('pot'));
  fxBurst($('brew-fx'), p.x, p.y - 20, { count: 26, chars: ['💥', '🔥', '💨', '✴️', '🦴'], min: 70, max: 200, dur: 1300, font: 30 });
  fxBurst($('brew-fx'), p.x, p.y - 20, { count: 40, colors: brew.picks.map((id) => INGREDIENTS.find((x) => x.id === id).c).concat(['#ff2d55', '#ffa500']), min: 60, max: 220, dur: 1100, size: 12 });
  fxBurst($('brew-fx'), p.x, p.y - 30, { count: 10, chars: ['☁️'], min: 30, max: 90, up: true, cone: 1.6, dur: 2200, font: 34, endScale: 2 });
  Sound.sfx('flash');
  Sound.sfx('bad');
  renderBrew();
}

function resetBrew() {
  clearInterval(brew.timer);
  clearTimeout(brew.startT);
  brew.phase = 'pick';
  brew.picks = [];
  brew.ch = -1;
  brew.result = null;
  brew.msg = 'pick';
  const stage = $('brew-stage');
  stage.classList.remove('success', 'boom', 'charged');
  $('brew-fx').textContent = '';
  $('brew-challenge').classList.add('hidden');
  $('brew-code').value = '';
  $('brew-time').textContent = String(BREW_TIME / 1000);
  $('brew-bar').style.width = '100%';
  $('brew-bar').classList.remove('low');
  renderBrew();
  refreshTrack();
}

// Quitter l'onglet pendant une partie : on annule proprement (pas d'explosion fantôme)
function abortBrew() {
  if (brew.phase === 'stir' || brew.phase === 'challenge') resetBrew();
}

function renderBrew() {
  const box = $('ingredients');
  box.textContent = '';
  INGREDIENTS.forEach((ing) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ingredient' + (brew.picks.includes(ing.id) ? ' used' : '');
    b.style.setProperty('--c', ing.c);
    b.disabled = brew.phase !== 'pick' || brew.picks.includes(ing.id);
    const e = document.createElement('span');
    e.className = 'ing-e';
    e.textContent = ing.e;
    const n = document.createElement('span');
    n.className = 'ing-n';
    n.textContent = ing[lang];
    b.append(e, n);
    b.addEventListener('click', () => addIngredient(ing.id, b));
    box.appendChild(b);
  });
  $('brew-count').textContent = brew.picks.length;
  $('pot-liquid').style.background = brewColor();
  $('pot').classList.toggle('full', brew.picks.length > 0);
  $('brew-score').textContent = brew.result && brew.result.win ? brew.result.score : 0;
  const B = I18N[lang];
  $('brew-msg').textContent = B.brewMsg[brew.msg] || '';
  $('brew-task').textContent = brew.ch >= 0 ? '🧩 ' + BREW_CHALLENGES[brew.ch].hint[lang] : '';
  const r = brew.result;
  let res = '';
  if (r && r.win) res = B.brewWin(BREW_NAMES[r.nameIdx][lang], r.score, r.isBest);
  else if (r) res = B.brewBoom(BREW_CHALLENGES[r.ch].fix[0]);
  $('brew-result').textContent = res;
  $('brew-result').style.whiteSpace = 'pre-line';
}

$('brew-code').addEventListener('input', () => checkBrew(false));
$('brew-check').addEventListener('click', () => checkBrew(true));
$('brew-reset').addEventListener('click', () => { resetBrew(); Sound.sfx('click'); });
// Tab dans l'éditeur de la potion : insère 4 espaces au lieu de quitter le champ
$('brew-code').addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const el = e.target, s = el.selectionStart, en = el.selectionEnd;
    el.value = el.value.slice(0, s) + '    ' + el.value.slice(en);
    el.selectionStart = el.selectionEnd = s + 4;
    checkBrew(false);
  }
});

/* =========================================================
   JEU 5 : RESSUSCITE LE MONSTRE DE FRANKENSTEIN
   ========================================================= */
const MONSTER_PUZZLES = [
  { name: { fr: 'Le cœur qui salue', en: 'The greeting heart' },
    lines: ['def saluer(nom):', '    message = "Bonjour " + nom', '    return message', 'print(saluer("Igor"))'] },
  { name: { fr: 'Le cerveau calculateur', en: 'The calculating brain' },
    lines: ['total = 0', 'for i in range(1, 4):', '    total = total + i', 'print(total)'] },
  { name: { fr: 'Le bras qui décide', en: 'The deciding arm' },
    lines: ['age = 20', 'if age >= 18:', '    print("Majeur")', 'else:', '    print("Mineur")'] },
  { name: { fr: 'Les jambes qui comptent', en: 'The counting legs' },
    lines: ['def carre(x):', '    return x * x', 'nombres = [1, 2, 3]', 'for n in nombres:', '    print(carre(n))'] },
  { name: { fr: 'Le réveil du monstre', en: 'The monster awakens' },
    lines: ['vivant = False', 'while not vivant:', '    print("Bzzzt !")', '    vivant = True', 'print("IL EST VIVANT !")'] }
];
const MON_TIME = 30;
const MON_PARTS = ['.m-leg.l', '.m-leg.r', '.m-body', '.m-arm.l', '.m-arm.r', '.m-head'];

const mon = { running: false, pz: -1, step: 0, time: MON_TIME, tick: null, score: 0, order: [], used: [], result: null, round: 0 };

function monRevealParts() {
  const pz = MONSTER_PUZZLES[mon.pz];
  const shown = pz ? Math.round(mon.step / pz.lines.length * MON_PARTS.length) : 0;
  MON_PARTS.forEach((sel, i) => {
    const el = document.querySelector('#monster ' + sel);
    if (el) el.classList.toggle('on', i < shown);
  });
}

function startMonster() {
  stopMonster(false);
  mon.pz = mon.round % MONSTER_PUZZLES.length;
  mon.round++;
  const n = MONSTER_PUZZLES[mon.pz].lines.length;
  let order;
  do { order = shuffle([...Array(n).keys()]); } while (order.every((v, i) => v === i));
  Object.assign(mon, { running: true, step: 0, time: MON_TIME, score: 0, order, used: [], result: null });
  $('monster').className = 'monster';
  $('mon-assembled').textContent = '';
  $('mon-start').disabled = true;
  monRevealParts();
  renderMonster();
  mon.tick = setInterval(() => {
    mon.time--;
    $('mon-time').textContent = Math.max(0, mon.time);
    if (mon.time <= 0) failMonster();
  }, 1000);
  Sound.sfx('click');
  refreshTrack();
}

function clickPiece(idx, btn) {
  if (!mon.running || mon.used.includes(idx)) return;
  const lines = MONSTER_PUZZLES[mon.pz].lines;
  // Deux lignes identiques sont interchangeables : on compare le texte
  if (lines[idx] === lines[mon.step]) {
    mon.used.push(idx);
    mon.step++;
    mon.score += 20;
    $('mon-assembled').textContent += (mon.step > 1 ? '\n' : '') + lines[idx];
    monRevealParts();
    const lab = $('monster-lab');
    const s = lab.getBoundingClientRect();
    const m = $('monster').getBoundingClientRect();
    fxBurst(lab, m.left - s.left + m.width / 2, m.top - s.top + m.height / 2, { count: 12, colors: ['#39ff14', '#ffe600', '#fff'], min: 20, max: 70, dur: 700, size: 6 });
    Sound.sfx('good');
    if (mon.step === lines.length) winMonster();
    else renderMonster();
  } else {
    mon.time = Math.max(0, mon.time - 3);
    $('mon-time').textContent = mon.time;
    btn.classList.remove('wrong');
    void btn.offsetWidth;
    btn.classList.add('wrong');
    const mo = $('monster');
    mo.classList.remove('twitch');
    void mo.offsetWidth;
    mo.classList.add('twitch');
    Sound.sfx('bad');
    if (mon.time <= 0) failMonster();
  }
}

function winMonster() {
  mon.running = false;
  clearInterval(mon.tick);
  mon.score += mon.time * 5;
  const isBest = mon.score > bestMonster;
  if (isBest) { bestMonster = mon.score; store.set('bestMonster', bestMonster); }
  addGlobal(mon.score);
  mon.result = { win: true, score: mon.score, isBest };
  $('mon-start').disabled = false;
  const lg = $('lightning');
  lg.classList.remove('strike');
  void lg.offsetWidth;
  lg.classList.add('strike');
  $('monster').classList.add('alive');
  const lab = $('monster-lab');
  fxBurst(lab, lab.clientWidth / 2, 30, { count: 24, chars: ['⚡', '✨'], min: 40, max: 150, dur: 1200, font: 26 });
  Sound.sfx('flash');
  setTimeout(() => Sound.sfx('fanfare'), 300);
  renderMonster();
  refreshTrack();
}

function failMonster() {
  if (!mon.running) return;
  mon.running = false;
  clearInterval(mon.tick);
  mon.result = { win: false };
  $('mon-start').disabled = false;
  $('monster').classList.add('dead');
  $('mon-assembled').textContent = MONSTER_PUZZLES[mon.pz].lines.join('\n');
  Sound.sfx('die');
  renderMonster();
  refreshTrack();
}

function stopMonster(finished) {
  clearInterval(mon.tick);
  if (mon.running && !finished) {
    mon.running = false;
    mon.result = null;
    $('mon-start').disabled = false;
    renderMonster();
  }
}

function renderMonster() {
  const B = I18N[lang];
  const pz = MONSTER_PUZZLES[mon.pz];
  $('mon-time').textContent = Math.max(0, mon.time);
  $('mon-score').textContent = mon.score;
  $('mon-step').textContent = mon.step;
  $('mon-total').textContent = pz ? pz.lines.length : 0;
  $('mon-name').textContent = pz ? '🫀 ' + pz.name[lang] : B.monIdle;
  const box = $('mon-pieces');
  box.textContent = '';
  if (pz && (mon.running || mon.result)) {
    mon.order.forEach((idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mon-piece' + (mon.used.includes(idx) ? ' used' : '');
      b.textContent = pz.lines[idx];
      b.disabled = !mon.running || mon.used.includes(idx);
      b.addEventListener('click', () => clickPiece(idx, b));
      box.appendChild(b);
    });
  }
  const r = mon.result;
  $('mon-result').textContent = r ? (r.win ? B.monWin(r.score, r.isBest) : B.monFail) : '';
  $('mon-start').textContent = mon.round > 0 && !mon.running ? t('replay') : t('start');
}

$('mon-start').addEventListener('click', startMonster);

/* =========================================================
   LE FANTÔME QUI ÉCRIT SUR LA TABLE D'AUTOPSIE
   ========================================================= */
// Le fantôme n'écrit plus tes frappes : il exécute ton code (s'il est correct) et écrit sa SORTIE.
const gw = { shown: '', target: '', timer: null, status: 'idle', err: false, runId: 0 };
const GW_MAX = 5000;

function gwRender() {
  const pre = $('ghost-writing');
  const s = gw.shown.length > GW_MAX ? '…' + gw.shown.slice(-GW_MAX) : gw.shown;
  const fresh = Math.min(3, s.length);
  pre.textContent = '';
  pre.appendChild(document.createTextNode(s.slice(0, s.length - fresh)));
  const f = document.createElement('span');
  f.className = 'gw-fresh';
  f.textContent = s.slice(s.length - fresh);
  pre.appendChild(f);
  const g = document.createElement('span');
  g.className = 'gw-ghost' + (gw.timer ? ' writing' : '');
  g.textContent = '👻';
  const q = document.createElement('span');
  q.className = 'gw-quill';
  q.textContent = '✒️';
  g.appendChild(q);
  pre.appendChild(g);
  pre.classList.toggle('err', gw.err);
  const st = $('ghost-status');
  st.textContent = I18N[lang].tableStatus[gw.status] || '';
  st.className = 'ghost-status ' + gw.status;
  $('ghost-table').classList.toggle('empty', !s && gw.status === 'idle');
  $('ghost-table').classList.toggle('busy', gw.status === 'loading' || gw.status === 'running');
  pre.scrollTop = pre.scrollHeight;
}

function gwTick() {
  const target = gw.target;
  let s = gw.shown;
  if (s === target) {
    clearInterval(gw.timer);
    gw.timer = null;
    gwRender();
    return;
  }
  if (target.startsWith(s)) {
    // Le fantôme écrit la sortie, plus vite si elle est longue
    const backlog = target.length - s.length;
    const step = backlog > 400 ? Math.ceil(backlog / 12) : backlog > 60 ? 4 : 1;
    s = target.slice(0, s.length + step);
  } else {
    // Le fantôme efface l'ancienne sortie avant d'écrire la nouvelle
    let i = 0;
    while (i < s.length && i < target.length && s[i] === target[i]) i++;
    const over = s.length - i;
    s = s.slice(0, Math.max(i, s.length - Math.max(3, Math.ceil(over / 5))));
  }
  gw.shown = s;
  gwRender();
}

// Change l'état de la table et ce que le fantôme doit écrire
function gwSet(status, text, isErr) {
  gw.status = status;
  gw.target = text || '';
  gw.err = !!isErr;
  if (REDUCED_MOTION) { gw.shown = gw.target; gwRender(); return; }
  if (!gw.timer && gw.shown !== gw.target) gw.timer = setInterval(gwTick, 30);
  gwRender();
}

function gwReset() { gw.runId++; gwSet('idle', ''); }

// Tu modifies le code : l'ancienne sortie ne correspond plus, le fantôme l'efface
$('input').addEventListener('input', () => {
  if (gw.status !== 'idle' && gw.status !== 'edited') { gw.runId++; gwSet('edited', ''); }
});

/* ---------- Exécution du code dans un Worker (la page ne gèle jamais) ---------- */
const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const PY_LOAD_TIMEOUT = 90000; // premier chargement de Python (~10 Mo)
const RUN_TIMEOUT = 5000;      // au-delà : boucle infinie probable, on coupe

const PY_WORKER_SRC = `
let py = null;
self.onmessage = async (e) => {
  const { code, base } = e.data;
  try {
    if (!py) {
      importScripts(base + 'pyodide.js');
      py = await loadPyodide({ indexURL: base });
    }
    self.postMessage({ ready: true });
    let out = '';
    const push = (s) => { if (out.length < 8000) out += s + '\\n'; };
    py.setStdout({ batched: push });
    py.setStderr({ batched: push });
    py.runPython("import builtins\\ndef _ghost_input(prompt=''):\\n    print(str(prompt) + '42')\\n    return '42'\\nbuiltins.input = _ghost_input");
    try {
      py.runPython(code);
      self.postMessage({ done: true, out });
    } catch (err) {
      const lines = String((err && err.message) || err).trim().split('\\n');
      self.postMessage({ done: true, out, error: lines[lines.length - 1] });
    }
  } catch (err) {
    self.postMessage({ fail: true, error: String((err && err.message) || err) });
  }
};`;

const JS_WORKER_SRC = `
self.onmessage = (e) => {
  let out = '';
  const show = (x) => {
    if (typeof x === 'string') return x;
    try { const j = JSON.stringify(x); return j === undefined ? String(x) : j; } catch (_) { return String(x); }
  };
  const log = (...a) => { if (out.length < 8000) out += a.map(show).join(' ') + '\\n'; };
  ['log', 'info', 'warn', 'error', 'debug'].forEach((k) => { console[k] = log; });
  try {
    (0, eval)(e.data.code);
    self.postMessage({ done: true, out });
  } catch (err) {
    self.postMessage({ done: true, out, error: (err && err.name ? err.name + ': ' : '') + ((err && err.message) || err) });
  }
};`;

const runner = { py: null, pyReady: false, busy: false };

function makeWorker(src) {
  const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
  const w = new Worker(url);
  URL.revokeObjectURL(url);
  return w;
}

function runPython(code, onReady) {
  return new Promise((resolve) => {
    if (runner.busy && runner.py) { runner.py.terminate(); runner.py = null; runner.pyReady = false; }
    if (!runner.py) { runner.py = makeWorker(PY_WORKER_SRC); runner.pyReady = false; }
    const w = runner.py;
    runner.busy = true;
    let timer = null;
    const finish = (res) => {
      clearTimeout(timer);
      runner.busy = false;
      w.onmessage = null;
      w.onerror = null;
      resolve(res);
    };
    const kill = (res) => { w.terminate(); if (runner.py === w) { runner.py = null; runner.pyReady = false; } finish(res); };
    timer = setTimeout(() => kill(runner.pyReady ? { timeout: true } : { fail: true }), runner.pyReady ? RUN_TIMEOUT : PY_LOAD_TIMEOUT);
    w.onmessage = (e) => {
      const d = e.data || {};
      if (d.ready) {
        if (!runner.pyReady) { runner.pyReady = true; if (onReady) onReady(); }
        clearTimeout(timer);
        timer = setTimeout(() => kill({ timeout: true }), RUN_TIMEOUT);
      } else if (d.fail) kill({ fail: true });
      else if (d.done) finish(d);
    };
    w.onerror = (ev) => { if (ev && ev.preventDefault) ev.preventDefault(); kill({ fail: true }); };
    w.postMessage({ code, base: PYODIDE_BASE });
  });
}

function runJs(code) {
  return new Promise((resolve) => {
    let w;
    try { w = makeWorker(JS_WORKER_SRC); } catch (e) { resolve({ fail: true }); return; }
    const timer = setTimeout(() => { w.terminate(); resolve({ timeout: true }); }, RUN_TIMEOUT);
    w.onmessage = (e) => { clearTimeout(timer); w.terminate(); resolve(e.data || {}); };
    w.onerror = (ev) => { if (ev && ev.preventDefault) ev.preventDefault(); clearTimeout(timer); w.terminate(); resolve({ done: true, out: '', error: (ev && ev.message) || 'Error' }); };
    w.postMessage({ code });
  });
}

// JavaScript exécutable ? (pas du HTML, ni du Java / C / PHP)
function isRunnableJs(code) {
  if (/<\/?[a-z][\w-]*[\s>]/i.test(code) && /^\s*</.test(code)) return false;
  return !/#include|public\s+(static|class)|System\.out|\bprintf\s*\(|<\?php|\bstd::|\bfn\s+main\b|\bpackage\s+main\b/.test(code);
}

// Appelé après chaque autopsie
async function ghostRun(report, code) {
  const id = ++gw.runId;
  if (!report || !report.lint) { gwSet('notCode', ''); return; }
  if (report.errors.some((e) => e.sev === 'error')) { gwSet('refused', ''); return; }
  let res;
  if (report.lint === 'python') {
    gwSet(runner.pyReady ? 'running' : 'loading', '');
    res = await runPython(code, () => { if (id === gw.runId) gwSet('running', ''); });
  } else if (isRunnableJs(code)) {
    gwSet('running', '');
    res = await runJs(code);
  } else {
    gwSet('unsupported', '');
    return;
  }
  if (id !== gw.runId) return; // le code a changé entre-temps
  if (res.fail) { gwSet('offline', ''); return; }
  if (res.timeout) { gwSet('timeout', ''); return; }
  let text = String(res.out || '').replace(/\s+$/, '');
  if (res.error) {
    text += (text ? '\n' : '') + '💥 ' + res.error;
    gwSet('runtimeError', text, true);
  } else if (!text) {
    gwSet('noOutput', '');
  } else {
    gwSet('output', text);
  }
}


/* =========================================================
   CHAT DU FANTÔME : expert Python + discussion (100 % local)
   ========================================================= */
// Chaque réponse existe en FR et EN au même index (la conversation se retraduit).
// Ordre = priorité. 'talk: true' = petite discussion (testée en premier pour les messages courts).
const CHAT_KB = [
  // ---------- Erreurs Python ----------
  { id: 'e_syntax', re: /syntax\s?error|erreur de syntaxe|invalid syntax/i,
    fr: ["SyntaxError : Python n'arrive même pas à lire ton code. Vérifie autour de la ligne indiquée (et celle d'avant !) :\n• un « : » oublié après if / for / while / def / class\n• une parenthèse, un crochet ou un guillemet pas refermé\n• « = » au lieu de « == » dans une condition\nColle-moi ton code, je te dis où ça cloche."],
    en: ["SyntaxError: Python can't even read your code. Check around the reported line (and the one before!):\n• a missing « : » after if / for / while / def / class\n• an unclosed bracket, parenthesis or quote\n• « = » instead of « == » in a condition\nPaste your code and I'll tell you what's wrong."] },
  { id: 'e_indent', re: /indentation\s?error|unexpected indent|expected an indented|unindent|tab\s?error|erreur d'indentation/i,
    fr: ["IndentationError : en Python, les espaces au début des lignes définissent les blocs.\n• Après une ligne qui finit par « : », la suivante doit être décalée (4 espaces).\n• Toutes les lignes d'un même bloc ont exactement le même décalage.\n• Ne mélange jamais tabulations et espaces.\n\nif x > 0:\n    print(\"positif\")   # 4 espaces"],
    en: ["IndentationError: in Python, leading spaces define blocks.\n• After a line ending with « : », the next one must be indented (4 spaces).\n• All lines of a block have exactly the same indentation.\n• Never mix tabs and spaces.\n\nif x > 0:\n    print(\"positive\")   # 4 spaces"] },
  { id: 'e_name', re: /name\s?error|is not defined|n'est pas d[ée]fini/i,
    fr: ["NameError : tu utilises un nom qui n'existe pas (encore).\n• Faute de frappe ? (« prnt », « Nom » au lieu de « nom » : Python fait la différence majuscules/minuscules)\n• Variable utilisée AVANT d'être créée ?\n• Oubli d'un import (ex : « import math » avant math.sqrt) ?\n• Texte sans guillemets : print(bonjour) au lieu de print(\"bonjour\")."],
    en: ["NameError: you're using a name that doesn't exist (yet).\n• Typo? (« prnt », « Name » instead of « name »: Python is case-sensitive)\n• Variable used BEFORE it's created?\n• Missing import (e.g. « import math » before math.sqrt)?\n• Text without quotes: print(hello) instead of print(\"hello\")."] },
  { id: 'e_type', re: /type\s?error|unsupported operand|can only concatenate|not callable|not subscriptable|not iterable/i,
    fr: ["TypeError : tu mélanges des types incompatibles.\n• \"Âge : \" + 20 ➜ impossible. Écris \"Âge : \" + str(20) ou f\"Âge : {20}\".\n• « object is not callable » : tu as mis des () sur quelque chose qui n'est pas une fonction (ou tu as écrasé une fonction, ex : list = [1, 2]).\n• « not subscriptable » : tu utilises [ ] sur un nombre ou sur None."],
    en: ["TypeError: you're mixing incompatible types.\n• \"Age: \" + 20 ➜ impossible. Write \"Age: \" + str(20) or f\"Age: {20}\".\n• « object is not callable »: you put () on something that isn't a function (or you overwrote one, e.g. list = [1, 2]).\n• « not subscriptable »: you used [ ] on a number or on None."] },
  { id: 'e_value', re: /value\s?error|invalid literal/i,
    fr: ["ValueError : le type est bon mais la valeur ne va pas. Classique : int(\"douze\") ou int(\"3.5\").\nProtège la conversion :\n\ntry:\n    n = int(input(\"Nombre : \"))\nexcept ValueError:\n    print(\"Ce n'est pas un nombre entier !\")"],
    en: ["ValueError: the type is right but the value isn't. Classic: int(\"twelve\") or int(\"3.5\").\nProtect the conversion:\n\ntry:\n    n = int(input(\"Number: \"))\nexcept ValueError:\n    print(\"That's not a whole number!\")"] },
  { id: 'e_index', re: /index\s?error|out of range|hors (des )?limites/i,
    fr: ["IndexError : tu demandes une case qui n'existe pas. Une liste de 3 éléments a les indices 0, 1 et 2 (pas 3 !).\n• Dernier élément : ma_liste[-1]\n• Vérifie avec len(ma_liste) avant d'accéder\n• Dans une boucle, préfère « for x in ma_liste » à range(len(...) + 1)."],
    en: ["IndexError: you're asking for a slot that doesn't exist. A 3-item list has indexes 0, 1 and 2 (not 3!).\n• Last item: my_list[-1]\n• Check len(my_list) before accessing\n• In a loop, prefer « for x in my_list » over range(len(...) + 1)."] },
  { id: 'e_key', re: /key\s?error/i,
    fr: ["KeyError : cette clé n'existe pas dans le dictionnaire.\n• Vérifie : if \"nom\" in d:\n• Ou utilise d.get(\"nom\", \"valeur par défaut\") qui ne plante jamais.\n• Attention aux majuscules et aux espaces dans les clés."],
    en: ["KeyError: that key doesn't exist in the dictionary.\n• Check first: if \"name\" in d:\n• Or use d.get(\"name\", \"default\") which never crashes.\n• Watch out for capitals and spaces in keys."] },
  { id: 'e_zero', re: /zero\s?division|division par z[ée]ro|divid(e|ed) by zero/i,
    fr: ["ZeroDivisionError : diviser par zéro, même un fantôme ne sait pas faire. Teste le diviseur avant :\n\nif b != 0:\n    print(a / b)\nelse:\n    print(\"Division impossible\")"],
    en: ["ZeroDivisionError: dividing by zero, not even a ghost can do that. Test the divisor first:\n\nif b != 0:\n    print(a / b)\nelse:\n    print(\"Can't divide\")"] },
  { id: 'e_attr', re: /attribute\s?error|has no attribute/i,
    fr: ["AttributeError : l'objet n'a pas cette méthode ou cet attribut.\n• Faute de frappe : ma_liste.apend() au lieu de append()\n• Mauvais type : une liste n'a pas .upper(), une chaîne n'a pas .append()\n• « 'NoneType' has no attribute » : une fonction t'a renvoyé None (souvent un return oublié)."],
    en: ["AttributeError: the object doesn't have that method or attribute.\n• Typo: my_list.apend() instead of append()\n• Wrong type: a list has no .upper(), a string has no .append()\n• « 'NoneType' has no attribute »: a function returned None (often a forgotten return)."] },
  { id: 'e_import', re: /module\s?not\s?found|import\s?error|no module named/i,
    fr: ["ModuleNotFoundError : Python ne trouve pas ce module.\n• Module externe ? Installe-le : pip install nom_du_module\n• Ton propre fichier ? Il doit être dans le même dossier, et ne l'appelle pas comme un module existant (random.py, math.py...).\n• Vérifie l'orthographe de l'import."],
    en: ["ModuleNotFoundError: Python can't find that module.\n• External module? Install it: pip install module_name\n• Your own file? It must be in the same folder, and don't name it like an existing module (random.py, math.py...).\n• Check the spelling of the import."] },
  { id: 'e_file', re: /file\s?not\s?found|no such file/i,
    fr: ["FileNotFoundError : le fichier n'est pas là où tu crois. Le chemin est relatif au dossier depuis lequel tu LANCES le script. Vérifie le nom, l'extension (.txt), et utilise un chemin complet en cas de doute."],
    en: ["FileNotFoundError: the file isn't where you think. The path is relative to the folder you RUN the script from. Check the name, the extension (.txt), and use a full path if in doubt."] },
  { id: 'e_unbound', re: /unbound\s?local/i,
    fr: ["UnboundLocalError : tu modifies dans une fonction une variable qui vient de l'extérieur. Le mieux : passe-la en paramètre et renvoie le résultat avec return. (En dernier recours : « global ma_variable ».)"],
    en: ["UnboundLocalError: you're modifying, inside a function, a variable that comes from outside. Best: pass it as a parameter and return the result. (Last resort: « global my_variable ».)"] },
  { id: 'e_recursion', re: /recursion\s?error|maximum recursion|r[ée]cursi|recursion/i,
    fr: ["Récursion : une fonction qui s'appelle elle-même. Il lui faut TOUJOURS un cas d'arrêt, sinon RecursionError.\n\ndef factorielle(n):\n    if n <= 1:          # cas d'arrêt\n        return 1\n    return n * factorielle(n - 1)\n\nprint(factorielle(5))  # 120"],
    en: ["Recursion: a function calling itself. It ALWAYS needs a stopping case, otherwise RecursionError.\n\ndef factorial(n):\n    if n <= 1:          # stopping case\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))  # 120"] },

  // ---------- Petite discussion ----------
  { id: 'howareyou', talk: true, re: /((ça|ca|sa)\s*va\s*\??\s*$)|comment (vas|allez)[- ]?(tu|vous)|comment tu vas|how are you|how'?s it going|quoi de neuf|what'?s up/i,
    fr: ["Ça va très bien, merci ! Enfin... pour un mort. Mes chaînes cliquettent, mon serveur est glacé, tout est normal. Et toi, ton code se porte bien ?", "Je flotte, je hante, je debugue. La belle vie de fantôme ! Et toi, ça va ?"],
    en: ["Doing great, thanks! Well... for a dead guy. My chains rattle, my server is freezing, all normal. And you, how's your code doing?", "Floating, haunting, debugging. The good ghost life! And you, how are you?"] },
  { id: 'fine', talk: true, re: /je vais (tr[eè]s )?bien|(ça|ca) va (tr[eè]s )?bien|tr[eè]s bien|i'?m (fine|good|great|ok)|super bien|nickel|tranquille/i,
    fr: ["Parfait ! Un développeur heureux, c'est rare, profitons-en. Tu veux apprendre un truc en Python ? Boucles, listes, fonctions, classes... demande !", "Excellent ! Alors au travail : colle-moi un code Python et je le dissèque. 🔬"],
    en: ["Perfect! A happy developer is rare, let's enjoy it. Want to learn something in Python? Loops, lists, functions, classes... just ask!", "Excellent! Back to work then: paste me some Python code and I'll dissect it. 🔬"] },
  { id: 'sad', talk: true, re: /triste|d[ée]prim|fatigu|j'en ai marre|je suis nul|je comprends rien|d[ée]courag|\bsad\b|tired|depressed|i suck|i don'?t understand anything/i,
    fr: ["Hé, courage. Même les meilleurs devs passent des heures sur un point-virgule. Fais une pause, bois de l'eau, et reviens : on corrigera ça ensemble, promis. 👻💜", "Tu sais, j'ai mis 50 ans à comprendre les pointeurs. Et je suis mort avant. Toi tu as le temps ! Pose-moi ta question, pas à pas."],
    en: ["Hey, hang in there. Even the best devs spend hours on a semicolon. Take a break, drink some water, come back: we'll fix it together, promise. 👻💜", "You know, it took me 50 years to understand pointers. And I died first. You've got time! Ask me your question, step by step."] },
  { id: 'love', talk: true, re: /je t'aime|t'es (trop )?(cool|g[ée]nial|sympa|dr[ôo]le)|tu es (trop )?(cool|g[ée]nial|sympa|dr[ôo]le)|love you|you'?re (so )?(cool|awesome|great|funny)/i,
    fr: ["Oh... personne ne m'avait dit ça depuis 1970. 👻💜 Je rougirais si j'avais encore du sang.", "Arrête, tu vas faire fondre mon ectoplasme !"],
    en: ["Oh... nobody's said that to me since 1970. 👻💜 I'd blush if I still had blood.", "Stop it, you'll melt my ectoplasm!"] },
  { id: 'insult', talk: true, re: /\b(idiot|stupide|b[eê]te|imb[ée]cile|stupid|dumb|useless|nul)\b/i,
    fr: ["Je suis peut-être mort, mais mes réponses compilent, elles. 😏 Pose-moi plutôt une question Python !"],
    en: ["I may be dead, but my answers compile. 😏 Ask me a Python question instead!"] },
  { id: 'who', talk: true, re: /qui es[- ]?tu|t'es qui|ton nom|tu t'appelles|who are you|your name|what are you/i,
    fr: ["Je suis le Fantôme du Code : un développeur Python mort en 1970 en attendant la fin d'une compilation. Depuis, je hante ce labo et je connais Python par cœur. Questions, erreurs, code à disséquer : je suis là."],
    en: ["I am the Ghost of Code: a Python developer who died in 1970 waiting for a build to finish. Since then I haunt this lab and know Python by heart. Questions, errors, code to dissect: I'm here."] },
  { id: 'whatdo', talk: true, re: /tu fais quoi|que fais[- ]tu|tu sers [àa] quoi|tu sais faire quoi|what are you doing|what do you do|what can you do/i,
    fr: ["Je hante, je ricane et surtout je t'aide en Python :\n• j'explique (variables, boucles, listes, dictionnaires, fonctions, classes, fichiers, exceptions...)\n• j'explique les erreurs (SyntaxError, NameError, TypeError...)\n• colle ton code : je le dissèque et je te montre les erreurs ligne par ligne."],
    en: ["I haunt, I cackle and above all I help you with Python:\n• I explain things (variables, loops, lists, dicts, functions, classes, files, exceptions...)\n• I explain errors (SyntaxError, NameError, TypeError...)\n• paste your code: I dissect it and show errors line by line."] },
  { id: 'age', talk: true, re: /quel [âa]ge|how old/i,
    fr: ["J'ai l'âge de mon dernier commit : 1970. Techniquement, je suis plus vieux qu'Unix... de quelques secondes."],
    en: ["I'm as old as my last commit: 1970. Technically I'm older than Unix... by a few seconds."] },
  { id: 'frank', talk: true, re: /frankenstein|monstre|monster|\bigor\b/i,
    fr: ["Le Pr Frankenstein ? Mon voisin de labo. Il recoud des monstres, moi je recouds du code. Essaie le jeu « Ressuscite le Monstre » dans les Mini-Jeux : remets les lignes dans l'ordre et le monstre se réveille ! ⚡"],
    en: ["Prof. Frankenstein? My lab neighbour. He stitches monsters, I stitch code. Try the « Revive the Monster » game in Mini-Games: put the lines back in order and the monster wakes up! ⚡"] },
  { id: 'potionq', talk: true, re: /potion|ingr[ée]dient|chaudron|cauldron|baguette|wand/i,
    fr: ["La Potion du Savant Fou (onglet Mini-Jeux) : choisis 3 ingrédients, la baguette les remue, puis corrige le code Python maudit en moins de 10 secondes. Sinon... BOUM. 💥 Astuce : lis l'indice, c'est souvent un « : » ou une parenthèse."],
    en: ["The Mad Scientist's Potion (Mini-Games tab): pick 3 ingredients, the wand stirs them, then fix the cursed Python code in under 10 seconds. Otherwise... BOOM. 💥 Tip: read the hint, it's often a « : » or a parenthesis."] },
  { id: 'games', talk: true, re: /\bjeux?\b|jouer|\bgames?\b|\bplay\b|mini-?jeux/i,
    fr: ["Les Mini-Jeux du labo : 🐛 Chasse aux Bugs, 🧪 Défi du Savant Fou (quiz), 👻 Attrape-Fantômes, 🧪 Potion du Savant Fou (corrige le code en 10 s) et ⚡ Ressuscite le Monstre (remets le code dans l'ordre). Bonne chance, mortel !"],
    en: ["The lab Mini-Games: 🐛 Bug Hunt, 🧪 Mad Scientist's Challenge (quiz), 👻 Ghost Catcher, 🧪 Mad Scientist's Potion (fix the code in 10 s) and ⚡ Revive the Monster (put the code in order). Good luck, mortal!"] },
  { id: 'lab', talk: true, re: /autopsi|autopsy|laboratoire|\blab\b|\bscan\b|score de survie|survival score/i,
    fr: ["Le Laboratoire : colle ton code (ou une excuse bidon) et lance l'autopsie. Pour du code, le rapport dit s'il est CORRECT (100 %) ou liste les erreurs. Et si ton code est correct, je l'exécute et j'écris ce qu'il affiche sur la table d'autopsie. ✒️👻"],
    en: ["The Lab: paste your code (or a lame excuse) and run the autopsy. For code, the report says whether it's CORRECT (100 %) or lists the errors. And if your code is correct, I run it and write what it prints on the autopsy table. ✒️👻"] },
  { id: 'joke', talk: true, re: /blague|joke|dr[ôo]le|funny|rigol|humou?r/i,
    fr: ["Pourquoi les fantômes sont de mauvais développeurs ? Parce qu'ils passent à travers tous les tests.", "Pourquoi le programmeur Python porte-t-il des lunettes ? Parce qu'il ne voit pas en C. 🤓", "Un SQL entre dans un bar, va vers deux tables et demande : « Je peux me JOIN à vous ? »", "J'ai voulu raconter une blague sur les threads... mais la chute est arrivée avant le début."],
    en: ["Why are ghosts bad developers? They go right through every test.", "Why do Python programmers wear glasses? Because they can't C. 🤓", "A SQL query walks into a bar, goes up to two tables and asks: « Can I JOIN you? »", "I wanted to tell a joke about threads... but the punchline arrived before the setup."] },
  { id: 'bye', talk: true, re: /au revoir|\bbye\b|[àa] plus|[àa] bient[ôo]t|bonne nuit|good night|see you|ciao|\btchao\b/i,
    fr: ["Au revoir, mortel ! Je reste ici, à hanter tes fichiers. Reviens quand un bug te fait peur. 👻", "À bientôt ! N'oublie pas de sauvegarder ton code... on ne sait jamais qui rôde. 🌙"],
    en: ["Goodbye, mortal! I'll stay here haunting your files. Come back when a bug scares you. 👻", "See you soon! Don't forget to save your code... you never know who's lurking. 🌙"] },
  { id: 'thanks', talk: true, re: /merci|thanks|thank you|\bthx\b|\bty\b/i,
    fr: ["De rien ! Je me nourris de ta gratitude... et de tes stack traces. 👻", "Avec plaisir ! Reviens quand tu veux, je ne bouge pas d'ici (littéralement)."],
    en: ["You're welcome! I feed on your gratitude... and your stack traces. 👻", "My pleasure! Come back any time, I'm not going anywhere (literally)."] },
  { id: 'compliment', talk: true, re: /bravo|g[ée]nial|\bsuper\b|\bcool\b|\btop\b|awesome|great job|\bnice\b|excellent/i,
    fr: ["Merci ! Je fais de mon mieux pour un être sans corps. 😎"],
    en: ["Thanks! I do my best for a bodiless being. 😎"] },
  { id: 'greet', talk: true, re: /\bsalut\b|bonjour|bonsoir|coucou|hello|\bhi\b|\bhey\b|\byo\b|wesh|good (morning|evening|afternoon)/i,
    fr: ["Bouuuh... bonjour, mortel ! 👻 Comment vas-tu ? Pose-moi une question Python ou colle ton code, je le dissèque.", "Salut ! Bienvenue dans mon labo hanté. On parle de quoi : boucles, listes, fonctions, erreurs ?", "Coucou ! Ça fait plaisir de voir un vivant. Je t'écoute."],
    en: ["Boooo... hello, mortal! 👻 How are you? Ask me a Python question or paste your code, I'll dissect it.", "Hi! Welcome to my haunted lab. What shall we talk about: loops, lists, functions, errors?", "Hey! Nice to see a living one. I'm listening."] },

  // ---------- Python : notions ----------
  { id: 'p_what', re: /c'est quoi python|python c'est quoi|qu'est[- ]ce que python|what is python|apprendre python|learn python|commencer (en |le )?python|start(ing)? python|d[ée]buter/i,
    fr: ["Python est un langage simple et très lisible : on l'utilise pour l'IA, les sites web, l'automatisation, les jeux... Pour commencer :\n1. variables et print()\n2. conditions if / elif / else\n3. boucles for et while\n4. listes et dictionnaires\n5. fonctions (def)\n6. classes\nDemande-moi l'une de ces notions et je t'explique avec un exemple !"],
    en: ["Python is a simple, very readable language: used for AI, websites, automation, games... To get started:\n1. variables and print()\n2. if / elif / else conditions\n3. for and while loops\n4. lists and dictionaries\n5. functions (def)\n6. classes\nAsk me about any of these and I'll explain with an example!"] },
  { id: 'p_fstring', re: /f-?string|\bf"|formater|formatage|format\(|string format/i,
    fr: ["Les f-strings insèrent des variables dans du texte (Python 3.6+) :\n\nnom = \"Igor\"\nage = 42\nprint(f\"{nom} a {age} ans\")\nprint(f\"Prix : {3.14159:.2f} €\")   # 2 décimales"],
    en: ["f-strings put variables into text (Python 3.6+):\n\nname = \"Igor\"\nage = 42\nprint(f\"{name} is {age} years old\")\nprint(f\"Price: {3.14159:.2f} $\")   # 2 decimals"] },
  { id: 'p_print', re: /\bprint\b|afficher|affiche|display (text|something)|show (text|output)/i,
    fr: ["print() affiche du texte :\n\nprint(\"Bonjour !\")\nprint(\"a\", \"b\", sep=\"-\")     # a-b\nprint(\"sans retour\", end=\"\")\nprint(f\"Score : {10 + 5}\")\n\nEn Python 3, les parenthèses sont obligatoires."],
    en: ["print() displays text:\n\nprint(\"Hello!\")\nprint(\"a\", \"b\", sep=\"-\")     # a-b\nprint(\"no newline\", end=\"\")\nprint(f\"Score: {10 + 5}\")\n\nIn Python 3, parentheses are mandatory."] },
  { id: 'p_input', re: /\binput\b|saisie|saisir|demander (à|a) l'utilisateur|clavier|user input|ask the user/i,
    fr: ["input() lit ce que tape l'utilisateur. Attention : ça renvoie TOUJOURS du texte !\n\nnom = input(\"Ton nom ? \")\nage = int(input(\"Ton âge ? \"))   # conversion en nombre\nprint(f\"Salut {nom}, dans 10 ans tu auras {age + 10} ans\")"],
    en: ["input() reads what the user types. Careful: it ALWAYS returns text!\n\nname = input(\"Your name? \")\nage = int(input(\"Your age? \"))   # convert to a number\nprint(f\"Hi {name}, in 10 years you'll be {age + 10}\")"] },
  { id: 'p_convert', re: /conver(tir|sion|t)|\bcast\b|transformer en (nombre|texte|entier)|str\(|int\(|float\(/i,
    fr: ["Conversions de types :\n\nint(\"42\")      # 42\nfloat(\"3.5\")   # 3.5\nstr(10)         # \"10\"\nlist(\"abc\")    # ['a', 'b', 'c']\nbool(0)         # False\n\nint(\"abc\") provoque une ValueError : protège-la avec try / except."],
    en: ["Type conversions:\n\nint(\"42\")      # 42\nfloat(\"3.5\")   # 3.5\nstr(10)         # \"10\"\nlist(\"abc\")    # ['a', 'b', 'c']\nbool(0)         # False\n\nint(\"abc\") raises a ValueError: protect it with try / except."] },
  { id: 'p_variable', re: /variable|affectation|assign/i,
    fr: ["Une variable est une étiquette posée sur une valeur :\n\nnom = \"Igor\"      # texte (str)\nage = 42           # entier (int)\ntaille = 1.85      # décimal (float)\nvivant = True      # booléen (bool)\nage = age + 1      # on peut la modifier\n\nNoms : lettres, chiffres, _ ; pas d'espace, pas de chiffre au début. Python distingue majuscules et minuscules."],
    en: ["A variable is a label on a value:\n\nname = \"Igor\"     # text (str)\nage = 42           # integer (int)\nheight = 1.85      # decimal (float)\nalive = True       # boolean (bool)\nage = age + 1      # you can change it\n\nNames: letters, digits, _; no spaces, no leading digit. Python is case-sensitive."] },
  { id: 'p_types', re: /\btypes?\b|\bint\b|\bfloat\b|bool[ée]en|\bboolean\b|type\(/i,
    fr: ["Les types de base :\n• int : 42\n• float : 3.14\n• str : \"texte\"\n• bool : True / False\n• list : [1, 2, 3]\n• dict : {\"clé\": \"valeur\"}\n• tuple : (1, 2)\n• set : {1, 2, 3}\n• None : « rien »\nPour connaître le type : type(x)."],
    en: ["Basic types:\n• int: 42\n• float: 3.14\n• str: \"text\"\n• bool: True / False\n• list: [1, 2, 3]\n• dict: {\"key\": \"value\"}\n• tuple: (1, 2)\n• set: {1, 2, 3}\n• None: « nothing »\nTo know the type: type(x)."] },
  { id: 'p_slicing', re: /slic|d[ée]coupage|tranche|\[\s*-?\d*\s*:\s*-?\d*\s*\]|inverser (une|la) (cha[iî]ne|liste)|reverse a (string|list)/i,
    fr: ["Le slicing découpe une liste ou une chaîne : [début:fin:pas] (la fin est exclue).\n\nmot = \"FRANKENSTEIN\"\nmot[0:5]    # \"FRANK\"\nmot[-4:]    # \"TEIN\"\nmot[::-1]   # à l'envers\nliste[1:3]  # éléments 1 et 2"],
    en: ["Slicing cuts a list or string: [start:end:step] (end is excluded).\n\nword = \"FRANKENSTEIN\"\nword[0:5]   # \"FRANK\"\nword[-4:]   # \"TEIN\"\nword[::-1]  # reversed\nmy_list[1:3]  # items 1 and 2"] },
  { id: 'p_string', re: /cha[iî]ne|\bstrings?\b|\bstr\b|upper|lower|split|join|replace|strip|majuscule|minuscule/i,
    fr: ["Les chaînes (str) et leurs méthodes utiles :\n\ns = \"  Bonjour Igor  \"\ns.strip()            # enlève les espaces autour\ns.upper() / s.lower()\ns.replace(\"Igor\", \"Victor\")\n\"a,b,c\".split(\",\")  # ['a', 'b', 'c']\n\"-\".join([\"a\", \"b\"]) # \"a-b\"\nlen(s), \"Igor\" in s\n\nUne chaîne ne se modifie pas : chaque méthode renvoie une NOUVELLE chaîne."],
    en: ["Strings (str) and useful methods:\n\ns = \"  Hello Igor  \"\ns.strip()            # removes surrounding spaces\ns.upper() / s.lower()\ns.replace(\"Igor\", \"Victor\")\n\"a,b,c\".split(\",\")  # ['a', 'b', 'c']\n\"-\".join([\"a\", \"b\"]) # \"a-b\"\nlen(s), \"Igor\" in s\n\nStrings are immutable: each method returns a NEW string."] },
  { id: 'p_logic', re: /op[ée]rateurs? (logiques?|de comparaison)|logical operators?|comparison operators?|comparaison|\band\b.*\bor\b/i,
    fr: ["Comparaisons : == (égal), != (différent), <, >, <=, >=\nLogique : and (et), or (ou), not (non)\n\nif age >= 18 and pays == \"France\":\n    print(\"Majeur en France\")\nif not vivant or erreur:\n    print(\"Électrochoc !\")\n\nAttention : « = » affecte, « == » compare."],
    en: ["Comparisons: == (equal), != (not equal), <, >, <=, >=\nLogic: and, or, not\n\nif age >= 18 and country == \"France\":\n    print(\"Adult in France\")\nif not alive or error:\n    print(\"Electroshock!\")\n\nCareful: « = » assigns, « == » compares."] },
  { id: 'p_if', re: /\bif\b|\belif\b|\belse\b|condition|sinon|si alors/i,
    fr: ["Les conditions :\n\nnote = 14\nif note >= 16:\n    print(\"Très bien\")\nelif note >= 10:\n    print(\"Admis\")\nelse:\n    print(\"Rattrapage\")\n\n• « : » à la fin de chaque ligne if / elif / else\n• le bloc est indenté de 4 espaces\n• « elif », pas « else if »."],
    en: ["Conditions:\n\ngrade = 14\nif grade >= 16:\n    print(\"Great\")\nelif grade >= 10:\n    print(\"Passed\")\nelse:\n    print(\"Retake\")\n\n• « : » at the end of each if / elif / else line\n• the block is indented by 4 spaces\n• « elif », not « else if »."] },
  { id: 'p_range', re: /\brange\b/i,
    fr: ["range() génère une suite de nombres (la fin est exclue) :\n\nrange(5)         # 0, 1, 2, 3, 4\nrange(1, 6)      # 1 à 5\nrange(0, 10, 2)  # 0, 2, 4, 6, 8\nrange(5, 0, -1)  # 5, 4, 3, 2, 1\n\nfor i in range(3):\n    print(i)"],
    en: ["range() generates a sequence of numbers (end excluded):\n\nrange(5)         # 0, 1, 2, 3, 4\nrange(1, 6)      # 1 to 5\nrange(0, 10, 2)  # 0, 2, 4, 6, 8\nrange(5, 0, -1)  # 5, 4, 3, 2, 1\n\nfor i in range(3):\n    print(i)"] },
  { id: 'p_comprehension', re: /compr[ée]hension/i,
    fr: ["Les compréhensions de liste créent une liste en une ligne :\n\ncarres = [x * x for x in range(5)]          # [0, 1, 4, 9, 16]\npairs = [x for x in range(10) if x % 2 == 0]\nmots = [m.upper() for m in [\"bouh\", \"ah\"]]\n\nÉquivalent à une boucle for + append, en plus court."],
    en: ["List comprehensions build a list in one line:\n\nsquares = [x * x for x in range(5)]          # [0, 1, 4, 9, 16]\nevens = [x for x in range(10) if x % 2 == 0]\nwords = [w.upper() for w in [\"boo\", \"ah\"]]\n\nSame as a for loop + append, but shorter."] },
  { id: 'p_sort', re: /\bsort(ed)?\b|trier|\btri\b|ordre croissant|ascending|descending|d[ée]croissant/i,
    fr: ["Trier :\n\nnotes = [12, 5, 18]\nnotes.sort()                    # modifie la liste\nnouvelle = sorted(notes)        # nouvelle liste\nsorted(notes, reverse=True)     # décroissant\nsorted(mots, key=len)           # par longueur"],
    en: ["Sorting:\n\ngrades = [12, 5, 18]\ngrades.sort()                   # changes the list\nnew = sorted(grades)            # new list\nsorted(grades, reverse=True)    # descending\nsorted(words, key=len)          # by length"] },
  { id: 'p_break', re: /\bbreak\b|\bcontinue\b|sortir (d'une|de la) boucle|exit (a|the) loop/i,
    fr: ["break sort de la boucle, continue passe directement au tour suivant :\n\nfor n in range(10):\n    if n == 3:\n        continue   # saute le 3\n    if n == 6:\n        break      # arrête tout à 6\n    print(n)        # 0 1 2 4 5"],
    en: ["break exits the loop, continue jumps to the next round:\n\nfor n in range(10):\n    if n == 3:\n        continue   # skips 3\n    if n == 6:\n        break      # stops at 6\n    print(n)        # 0 1 2 4 5"] },
  { id: 'p_for', re: /boucle for|for loop|\bfor\b\s+\w+\s+in\b|boucle pour|it[ée]rer|iterate|parcourir/i,
    fr: ["La boucle for parcourt une séquence :\n\nfor i in range(3):\n    print(i)              # 0, 1, 2\n\nmonstres = [\"Igor\", \"Victor\"]\nfor nom in monstres:\n    print(\"Bonjour\", nom)\n\nfor i, nom in enumerate(monstres):\n    print(i, nom)         # avec l'indice"],
    en: ["The for loop goes through a sequence:\n\nfor i in range(3):\n    print(i)              # 0, 1, 2\n\nmonsters = [\"Igor\", \"Victor\"]\nfor name in monsters:\n    print(\"Hello\", name)\n\nfor i, name in enumerate(monsters):\n    print(i, name)        # with the index"] },
  { id: 'p_while', re: /boucle while|while loop|\bwhile\s+(true|not\b|\w+\s*(<|>|==|!=))|tant que|boucle infinie|infinite loop/i,
    fr: ["La boucle while répète tant que la condition est vraie :\n\ncompteur = 0\nwhile compteur < 3:\n    print(compteur)\n    compteur += 1     # sinon boucle infinie !\n\nwhile True:\n    rep = input(\"Quitter ? \")\n    if rep == \"oui\":\n        break"],
    en: ["The while loop repeats as long as the condition is true:\n\ncounter = 0\nwhile counter < 3:\n    print(counter)\n    counter += 1      # otherwise infinite loop!\n\nwhile True:\n    ans = input(\"Quit? \")\n    if ans == \"yes\":\n        break"] },
  { id: 'p_loop', re: /boucle|\bloops?\b|r[ée]p[ée]ter|repeat/i,
    fr: ["Deux boucles en Python :\n• for : quand on sait combien de fois / pour parcourir une liste\n  for i in range(5): ...\n• while : tant qu'une condition est vraie\n  while vies > 0: ...\nDemande « boucle for » ou « boucle while » pour un exemple détaillé."],
    en: ["Two loops in Python:\n• for: when you know how many times / to go through a list\n  for i in range(5): ...\n• while: as long as a condition is true\n  while lives > 0: ...\nAsk « for loop » or « while loop » for a detailed example."] },
  { id: 'p_dict', re: /dict|dictionnaire|cl[ée]s?[ -]valeurs?|key[- ]value/i,
    fr: ["Le dictionnaire associe des clés à des valeurs :\n\nmonstre = {\"nom\": \"Igor\", \"age\": 200}\nmonstre[\"nom\"]            # \"Igor\"\nmonstre[\"bras\"] = 2       # ajout\nmonstre.get(\"queue\", 0)   # 0 si absent (pas d'erreur)\nfor cle, val in monstre.items():\n    print(cle, val)\n\"nom\" in monstre          # True"],
    en: ["A dictionary maps keys to values:\n\nmonster = {\"name\": \"Igor\", \"age\": 200}\nmonster[\"name\"]           # \"Igor\"\nmonster[\"arms\"] = 2       # add\nmonster.get(\"tail\", 0)   # 0 if missing (no error)\nfor key, val in monster.items():\n    print(key, val)\n\"name\" in monster         # True"] },
  { id: 'p_tuple', re: /tuple/i,
    fr: ["Un tuple est une liste NON modifiable :\n\npoint = (3, 4)\nx, y = point        # déballage\nprint(point[0])     # 3\n\nUtile pour des valeurs qui ne doivent pas changer, ou pour renvoyer plusieurs valeurs d'une fonction : return a, b"],
    en: ["A tuple is a list that CAN'T be changed:\n\npoint = (3, 4)\nx, y = point        # unpacking\nprint(point[0])     # 3\n\nUseful for values that must not change, or to return several values from a function: return a, b"] },
  { id: 'p_set', re: /\bsets?\b|ensemble|doublons|duplicates/i,
    fr: ["Un set est un ensemble sans doublons :\n\ns = {1, 2, 2, 3}       # {1, 2, 3}\nsans_doublons = list(set([1, 1, 2]))\na & b   # intersection\na | b   # union\n5 in s  # test très rapide"],
    en: ["A set is a collection with no duplicates:\n\ns = {1, 2, 2, 3}       # {1, 2, 3}\nno_dupes = list(set([1, 1, 2]))\na & b   # intersection\na | b   # union\n5 in s  # very fast test"] },
  { id: 'p_list', re: /liste|\blists?\b|tableau|\barray\b|append/i,
    fr: ["Les listes :\n\nos = [\"crâne\", \"fémur\"]\nos.append(\"tibia\")      # ajoute à la fin\nos.insert(0, \"côte\")    # ajoute au début\nos.remove(\"fémur\")      # supprime une valeur\ndernier = os.pop()       # retire le dernier\nos[0], len(os), \"crâne\" in os\nos.sort()                # trie sur place\n\nLes indices commencent à 0."],
    en: ["Lists:\n\nbones = [\"skull\", \"femur\"]\nbones.append(\"tibia\")      # add at the end\nbones.insert(0, \"rib\")     # add at the start\nbones.remove(\"femur\")      # remove a value\nlast = bones.pop()         # remove the last\nbones[0], len(bones), \"skull\" in bones\nbones.sort()               # sort in place\n\nIndexes start at 0."] },
  { id: 'p_lambda', re: /lambda/i,
    fr: ["lambda crée une petite fonction anonyme en une ligne :\n\ndouble = lambda x: x * 2\nprint(double(5))   # 10\n\nmonstres.sort(key=lambda m: m[\"age\"])   # tri par âge\n\nPour plus d'une ligne, utilise def."],
    en: ["lambda creates a tiny anonymous one-line function:\n\ndouble = lambda x: x * 2\nprint(double(5))   # 10\n\nmonsters.sort(key=lambda m: m[\"age\"])   # sort by age\n\nFor more than one line, use def."] },
  { id: 'p_decorator', re: /d[ée]corateur|decorator/i,
    fr: ["Un décorateur enveloppe une fonction pour lui ajouter un comportement :\n\ndef hanté(f):\n    def wrapper(*args):\n        print(\"👻 Bouh !\")\n        return f(*args)\n    return wrapper\n\n@hanté\ndef saluer():\n    print(\"Bonjour\")\n\nsaluer()   # 👻 Bouh ! puis Bonjour"],
    en: ["A decorator wraps a function to add behaviour:\n\ndef haunted(f):\n    def wrapper(*args):\n        print(\"👻 Boo!\")\n        return f(*args)\n    return wrapper\n\n@haunted\ndef greet():\n    print(\"Hello\")\n\ngreet()   # 👻 Boo! then Hello"] },
  { id: 'p_generator', re: /g[ée]n[ée]rateur|generators?|\byield\b/i,
    fr: ["Un générateur produit les valeurs une par une avec yield (économe en mémoire) :\n\ndef compte_a_rebours(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor x in compte_a_rebours(3):\n    print(x)   # 3, 2, 1"],
    en: ["A generator yields values one by one (memory friendly):\n\ndef countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor x in countdown(3):\n    print(x)   # 3, 2, 1"] },
  { id: 'p_function', re: /\bfonctions?\b|\bfunctions?\b|\bdef\b|\breturn\b|param[eè]tre|parameter|argument/i,
    fr: ["Une fonction regroupe du code réutilisable :\n\ndef saluer(nom, cri=\"Bouh\"):     # cri a une valeur par défaut\n    message = f\"{cri} {nom} !\"\n    return message                 # renvoie le résultat\n\nprint(saluer(\"Igor\"))             # Bouh Igor !\nprint(saluer(\"Victor\", \"Salut\"))\n\nSans return, la fonction renvoie None. N'oublie pas le « : » et l'indentation."],
    en: ["A function groups reusable code:\n\ndef greet(name, shout=\"Boo\"):     # shout has a default value\n    message = f\"{shout} {name}!\"\n    return message                 # returns the result\n\nprint(greet(\"Igor\"))              # Boo Igor!\nprint(greet(\"Victor\", \"Hi\"))\n\nWithout return, a function returns None. Don't forget the « : » and the indentation."] },
  { id: 'p_inherit', re: /h[ée]ritage|h[ée]riter|inherit|super\(\)/i,
    fr: ["L'héritage : une classe enfant reprend tout de la classe parent.\n\nclass Monstre:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        return \"Grrr\"\n\nclass Zombie(Monstre):\n    def crier(self):          # on redéfinit\n        return super().crier() + \"... cerveaux !\"\n\nprint(Zombie(\"Bob\").crier())"],
    en: ["Inheritance: a child class gets everything from its parent.\n\nclass Monster:\n    def __init__(self, name):\n        self.name = name\n    def shout(self):\n        return \"Grrr\"\n\nclass Zombie(Monster):\n    def shout(self):          # override\n        return super().shout() + \"... brains!\"\n\nprint(Zombie(\"Bob\").shout())"] },
  { id: 'p_class', re: /classe|\bclass\b|objets?\b|\bobject\b|\bself\b|__init__|constructeur|constructor|\bpoo\b|\boop\b/i,
    fr: ["Les classes (programmation objet) :\n\nclass Monstre:\n    def __init__(self, nom, pv=100):   # constructeur\n        self.nom = nom                  # attribut\n        self.pv = pv\n\n    def blesser(self, degats):          # méthode\n        self.pv -= degats\n        return self.pv\n\nigor = Monstre(\"Igor\")\nigor.blesser(30)\nprint(igor.nom, igor.pv)   # Igor 70\n\nself = l'objet lui-même, toujours en premier paramètre des méthodes."],
    en: ["Classes (object-oriented programming):\n\nclass Monster:\n    def __init__(self, name, hp=100):   # constructor\n        self.name = name                # attribute\n        self.hp = hp\n\n    def hurt(self, damage):             # method\n        self.hp -= damage\n        return self.hp\n\nigor = Monster(\"Igor\")\nigor.hurt(30)\nprint(igor.name, igor.hp)   # Igor 70\n\nself = the object itself, always the first parameter of methods."] },
  { id: 'p_try', re: /\btry\b|\bexcept\b|exceptions?|g[ée]rer (les|une) erreurs?|handle errors?|\braise\b|finally/i,
    fr: ["Gérer les erreurs avec try / except :\n\ntry:\n    n = int(input(\"Nombre : \"))\n    print(10 / n)\nexcept ValueError:\n    print(\"Pas un nombre !\")\nexcept ZeroDivisionError:\n    print(\"Pas zéro !\")\nfinally:\n    print(\"Toujours exécuté\")\n\nLancer une erreur : raise ValueError(\"message\"). Évite le « except: » tout nu."],
    en: ["Handle errors with try / except:\n\ntry:\n    n = int(input(\"Number: \"))\n    print(10 / n)\nexcept ValueError:\n    print(\"Not a number!\")\nexcept ZeroDivisionError:\n    print(\"Not zero!\")\nfinally:\n    print(\"Always runs\")\n\nRaise an error: raise ValueError(\"message\"). Avoid a bare « except: »."] },
  { id: 'p_file', re: /fichiers?|\bfiles?\b|open\(|with open|lire un|[ée]crire dans|read a|write (to|a)/i,
    fr: ["Lire et écrire des fichiers (with ferme le fichier tout seul) :\n\nwith open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Bouh\\n\")          # \"w\" écrase, \"a\" ajoute\n\nwith open(\"notes.txt\", encoding=\"utf-8\") as f:\n    for ligne in f:\n        print(ligne.strip())"],
    en: ["Read and write files (with closes the file for you):\n\nwith open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Boo\\n\")           # \"w\" overwrites, \"a\" appends\n\nwith open(\"notes.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line.strip())"] },
  { id: 'p_pip', re: /\bpip\b|installer|install|venv|virtualenv|environnement virtuel|virtual env/i,
    fr: ["Installer des modules externes avec pip :\n\npip install requests\n\nBonne pratique, un environnement virtuel par projet :\npython -m venv venv\nvenv\\Scripts\\activate      (Windows)\nsource venv/bin/activate   (Mac / Linux)\npip install -r requirements.txt"],
    en: ["Install external modules with pip:\n\npip install requests\n\nGood practice, one virtual environment per project:\npython -m venv venv\nvenv\\Scripts\\activate      (Windows)\nsource venv/bin/activate   (Mac / Linux)\npip install -r requirements.txt"] },
  { id: 'p_random', re: /random|al[ée]atoire|hasard/i,
    fr: ["Le module random :\n\nimport random\nrandom.randint(1, 6)            # dé : 1 à 6\nrandom.choice([\"🐸\", \"🦇\"])      # un élément au hasard\nrandom.shuffle(ma_liste)        # mélange sur place\nrandom.random()                 # entre 0 et 1"],
    en: ["The random module:\n\nimport random\nrandom.randint(1, 6)            # dice: 1 to 6\nrandom.choice([\"🐸\", \"🦇\"])      # random item\nrandom.shuffle(my_list)         # shuffle in place\nrandom.random()                 # between 0 and 1"] },
  { id: 'p_math', re: /\bmath\b|racine|sqrt|puissance|\bpower\b|arrondi|\bround\b|calcul|op[ée]rations?|modulo|%/i,
    fr: ["Les calculs :\n\n7 + 2, 7 - 2, 7 * 2\n7 / 2    # 3.5 (division)\n7 // 2   # 3   (division entière)\n7 % 2    # 1   (reste, modulo)\n2 ** 3   # 8   (puissance)\nround(3.567, 2)   # 3.57\n\nimport math\nmath.sqrt(16), math.pi, math.floor(2.7)"],
    en: ["Maths:\n\n7 + 2, 7 - 2, 7 * 2\n7 / 2    # 3.5 (division)\n7 // 2   # 3   (integer division)\n7 % 2    # 1   (remainder, modulo)\n2 ** 3   # 8   (power)\nround(3.567, 2)   # 3.57\n\nimport math\nmath.sqrt(16), math.pi, math.floor(2.7)"] },
  { id: 'p_module', re: /\bimport\b|modules?\b|biblioth[eè]que|librar(y|ies)|packages?/i,
    fr: ["Les modules réutilisent du code :\n\nimport math\nprint(math.sqrt(25))\n\nfrom random import randint\nprint(randint(1, 10))\n\nimport datetime as dt\nprint(dt.date.today())\n\nTon propre fichier outils.py s'importe avec : import outils"],
    en: ["Modules let you reuse code:\n\nimport math\nprint(math.sqrt(25))\n\nfrom random import randint\nprint(randint(1, 10))\n\nimport datetime as dt\nprint(dt.date.today())\n\nYour own file tools.py is imported with: import tools"] },
  { id: 'p_len', re: /\blen\b|longueur|taille d'une|\blength\b/i,
    fr: ["len() donne la longueur : len(\"bouh\") ➜ 4, len([1, 2, 3]) ➜ 3, len({\"a\": 1}) ➜ 1."],
    en: ["len() gives the length: len(\"boo\") ➜ 3, len([1, 2, 3]) ➜ 3, len({\"a\": 1}) ➜ 1."] },
  { id: 'p_enumerate', re: /enumerate|\bzip\b/i,
    fr: ["enumerate donne l'indice + la valeur, zip parcourt plusieurs listes ensemble :\n\nfor i, nom in enumerate([\"Igor\", \"Victor\"]):\n    print(i, nom)\n\nfor nom, age in zip([\"Igor\", \"Victor\"], [200, 45]):\n    print(nom, age)"],
    en: ["enumerate gives index + value, zip walks several lists together:\n\nfor i, name in enumerate([\"Igor\", \"Victor\"]):\n    print(i, name)\n\nfor name, age in zip([\"Igor\", \"Victor\"], [200, 45]):\n    print(name, age)"] },
  { id: 'p_mapfilter', re: /\bmap\b|\bfilter\b/i,
    fr: ["map applique une fonction à chaque élément, filter garde ceux qui passent un test :\n\nlist(map(str.upper, [\"a\", \"b\"]))              # ['A', 'B']\nlist(filter(lambda x: x > 2, [1, 2, 3, 4]))    # [3, 4]\n\nSouvent, une compréhension de liste est plus lisible."],
    en: ["map applies a function to each item, filter keeps the ones that pass a test:\n\nlist(map(str.upper, [\"a\", \"b\"]))              # ['A', 'B']\nlist(filter(lambda x: x > 2, [1, 2, 3, 4]))    # [3, 4]\n\nOften a list comprehension is more readable."] },
  { id: 'p_scope', re: /\bglobal\b|port[ée]e|\bscope\b|variable locale|local variable/i,
    fr: ["Portée des variables : une variable créée dans une fonction n'existe QUE dans cette fonction. Pour modifier une variable extérieure, le mieux est de passer un paramètre et de faire return. « global x » existe, mais rend le code difficile à suivre."],
    en: ["Variable scope: a variable created in a function exists ONLY in that function. To change an outside variable, pass it as a parameter and return the result. « global x » exists, but makes code hard to follow."] },
  { id: 'p_none', re: /\bnone\b|\bnull\b|nonetype/i,
    fr: ["None veut dire « rien ». Une fonction sans return renvoie None. Pour tester : if x is None: (et pas == None)."],
    en: ["None means « nothing ». A function without return returns None. To test it: if x is None: (not == None)."] },
  { id: 'p_main', re: /__name__|__main__/i,
    fr: ["if __name__ == \"__main__\": exécute le code seulement quand le fichier est lancé directement (pas quand il est importé) :\n\ndef main():\n    print(\"Labo démarré\")\n\nif __name__ == \"__main__\":\n    main()"],
    en: ["if __name__ == \"__main__\": runs code only when the file is executed directly (not when imported):\n\ndef main():\n    print(\"Lab started\")\n\nif __name__ == \"__main__\":\n    main()"] },
  { id: 'p_comment', re: /commentaires?|docstring|comments? in python|write a comment/i,
    fr: ["Les commentaires :\n\n# commentaire sur une ligne\n\ndef soigner(monstre):\n    \"\"\"Docstring : explique ce que fait la fonction.\"\"\"\n    ...\n\nCommente le POURQUOI, pas le évident."],
    en: ["Comments:\n\n# single-line comment\n\ndef heal(monster):\n    \"\"\"Docstring: explains what the function does.\"\"\"\n    ...\n\nComment the WHY, not the obvious."] },
  { id: 'p_style', re: /pep ?8|bonnes pratiques|best practices?|clean code|code propre|style/i,
    fr: ["Style Python (PEP 8) :\n• 4 espaces d'indentation\n• noms_en_snake_case pour variables et fonctions, NomsEnCamelCase pour les classes\n• des espaces autour de = et des opérateurs\n• lignes de 79 à 99 caractères maximum\n• des noms qui disent ce qu'ils contiennent (pas x2, tmp3...)"],
    en: ["Python style (PEP 8):\n• 4-space indentation\n• snake_case names for variables and functions, CamelCase for classes\n• spaces around = and operators\n• lines of 79 to 99 characters max\n• names that say what they hold (not x2, tmp3...)"] },
  { id: 'p_debug', re: /d[ée]bug|\bpdb\b|breakpoint|d[ée]boguer/i,
    fr: ["Débuguer en Python :\n1. Lis le message d'erreur EN ENTIER, surtout la dernière ligne et le numéro de ligne.\n2. Ajoute des print(f\"x = {x}\") pour voir les valeurs.\n3. breakpoint() met le programme en pause (n = suivant, p x = afficher x, c = continuer).\n4. Colle-moi ton code ici : je le dissèque. 🔬"],
    en: ["Debugging in Python:\n1. Read the WHOLE error message, especially the last line and the line number.\n2. Add print(f\"x = {x}\") to see values.\n3. breakpoint() pauses the program (n = next, p x = print x, c = continue).\n4. Paste your code here: I'll dissect it. 🔬"] },
  { id: 'p_python', re: /python/i,
    fr: ["Python, c'est mon élément ! Demande-moi n'importe quelle notion : variables, conditions, boucles for / while, listes, dictionnaires, fonctions, classes, fichiers, exceptions, modules... ou colle ton code pour une autopsie."],
    en: ["Python is my element! Ask me any topic: variables, conditions, for / while loops, lists, dicts, functions, classes, files, exceptions, modules... or paste your code for an autopsy."] },

  // ---------- Autres langages (quelques classiques) ----------
  { id: 'w_undefined', re: /undefined|cannot read propert/i,
    fr: ["undefined (JavaScript) : ta variable n'a pas de valeur. Vérifie qu'elle existe AVANT de l'utiliser, et son orthographe. L'opérateur ?. évite le plantage : obj?.nom"],
    en: ["undefined (JavaScript): your variable has no value. Check it exists BEFORE using it, and its spelling. The ?. operator avoids the crash: obj?.name"] },
  { id: 'w_css', re: /\bcss\b|centrer|\bcenter\b|\bdiv\b|flexbox|z-index/i,
    fr: ["Centrer une div : sur le PARENT, display: flex; justify-content: center; align-items: center;. Des générations de fantômes sont mortes pour ce savoir."],
    en: ["Center a div: on the PARENT, display: flex; justify-content: center; align-items: center;. Generations of ghosts died for this knowledge."] },
  { id: 'w_git', re: /\bgit\b|merge|commit|rebase|conflit|conflict/i,
    fr: ["Git : git add . puis git commit -m \"message clair\" puis git push. En cas de conflit, cherche les <<<<<<<, garde la bonne version, supprime les marqueurs, puis commit. Et jamais de push --force un vendredi."],
    en: ["Git: git add . then git commit -m \"clear message\" then git push. On conflict, find the <<<<<<<, keep the right version, delete the markers, then commit. And never push --force on a Friday."] },

  // ---------- Aide générale ----------
  { id: 'help', re: /aide|help|astuce|\btips?\b|conseil|\bbugs?\b|erreur|error|marche pas|fonctionne pas|doesn'?t work|not working|broken|cass[ée]|crash|plante/i,
    fr: ["Pour t'aider au mieux :\n1. Colle ton code Python directement ici : je le dissèque ligne par ligne.\n2. Ou copie le message d'erreur (ex : « NameError: name 'x' is not defined »), je t'explique.\nAstuce de fantôme : la vraie erreur est souvent une ligne AU-DESSUS de celle indiquée."],
    en: ["To help you best:\n1. Paste your Python code right here: I'll dissect it line by line.\n2. Or copy the error message (e.g. « NameError: name 'x' is not defined »), I'll explain it.\nGhost tip: the real error is often one line ABOVE the reported one."] }
];

const CHAT_FALLBACK = {
  fr: ["Hmm, ma boule de cristal est floue. 🔮 Essaie par exemple : « comment faire une boucle for ? », « explique les dictionnaires », « c'est quoi une classe ? », ou colle ton code Python.", "Je n'ai pas compris, mortel. Je suis calé en Python : variables, listes, fonctions, classes, fichiers, erreurs... Pose ta question autrement, ou colle ton code !"],
  en: ["Hmm, my crystal ball is cloudy. 🔮 Try for example: « how do I write a for loop? », « explain dictionaries », « what is a class? », or paste your Python code.", "I didn't get that, mortal. I know Python inside out: variables, lists, functions, classes, files, errors... Rephrase your question, or paste your code!"]
};
const CHAT_INTRO = {
  fr: "Bouuuh ! Je suis le Fantôme du Code. 👻 Je connais Python par cœur (même mort). Dis-moi bonjour, pose une question (boucles, listes, fonctions, classes, erreurs...) ou colle ton code : je le dissèque !",
  en: "Boooo! I am the Ghost of Code. 👻 I know Python by heart (even dead). Say hi, ask a question (loops, lists, functions, classes, errors...) or paste your code: I'll dissect it!"
};

const chat = { open: false, msgs: [], last: {}, typing: false, intro: false, timer: null };

// Le message ressemble-t-il à du code Python à analyser ?
function chatLooksLikeCode(text) {
  const lines = text.split('\n').filter((l) => l.trim());
  if (/\?\s*$/.test(text.trim()) && lines.length < 2) return false;
  if (lines.length >= 2 && (looksLikePython(text) || /^\s*(def |class |for |while |if |import |from |print|return\b|\w+\s*=[^=])/m.test(text))) return true;
  return /^\s*(print\s*\(|print\s+["']|def\s+\w+\s*\(|class\s+\w+|for\s+\w+\s+in\s+|while\s+.+:|if\s+.+:|elif\s|import\s+\w+|from\s+\w+\s+import|\w+\s*=\s*[^=\s])[^\n]*$/.test(lines[0] || '') && lines.length <= 30;
}

function chatAnswer(text) {
  if (chatLooksLikeCode(text)) {
    return { from: 'bot', kind: 'lint', errors: lintPython(text) };
  }
  const short = text.trim().split(/\s+/).length <= 5;
  let rule = null;
  if (short) rule = CHAT_KB.find((r) => r.talk && r.re.test(text));
  if (!rule) rule = CHAT_KB.find((r) => !r.talk && r.re.test(text));
  if (!rule) rule = CHAT_KB.find((r) => r.re.test(text));
  if (!rule) return botLine('fallback', CHAT_FALLBACK.fr.length);
  return botLine(rule.id, rule.fr.length);
}

function botLine(id, n) {
  let idx = rand(0, n - 1);
  if (n > 1 && idx === chat.last[id]) idx = (idx + 1) % n;
  chat.last[id] = idx;
  return { from: 'bot', id, idx };
}

function chatText(m) {
  if (m.from === 'user') return m.text;
  if (m.kind === 'intro') return CHAT_INTRO[lang];
  if (m.kind === 'lint') {
    const B = I18N[lang];
    if (!m.errors.length) return B.chatLintOk;
    const list = m.errors.slice(0, 6).map((e) => `• ${t('line')} ${e.line} : ${PYMSG[lang][e.code](e.arg)}`).join('\n');
    const more = m.errors.length > 6 ? '\n' + B.chatLintMore(m.errors.length - 6) : '';
    return B.chatLintKo(m.errors.length) + '\n' + list + more + '\n' + B.chatLintEnd;
  }
  if (m.id === 'fallback') return CHAT_FALLBACK[lang][m.idx];
  const rule = CHAT_KB.find((r) => r.id === m.id);
  return rule ? rule[lang][m.idx] : '';
}

function renderChat() {
  const log = $('chat-log');
  log.textContent = '';
  chat.msgs.forEach((m) => {
    const d = document.createElement('div');
    d.className = 'msg ' + m.from + (m.kind === 'lint' ? ' lint' : '');
    d.textContent = chatText(m);
    log.appendChild(d);
  });
  if (chat.typing) {
    const d = document.createElement('div');
    d.className = 'msg bot typing';
    d.textContent = t('chatTyping') + ' ';
    for (let i = 0; i < 3; i++) { const dot = document.createElement('i'); dot.textContent = '.'; d.appendChild(dot); }
    log.appendChild(d);
  }
  log.scrollTop = log.scrollHeight;

  const chips = $('chat-chips');
  chips.textContent = '';
  t('chatChips').forEach((q) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = q;
    b.addEventListener('click', () => sendChat(q));
    chips.appendChild(b);
  });
  $('chat-toggle').setAttribute('aria-label', t('chatOpen'));
  $('chat-toggle').title = t('chatOpen');
}

function sendChat(raw) {
  const text = String(raw || '').replace(/\r/g, '').trim().slice(0, 4000);
  if (!text || chat.typing) return;
  chat.msgs.push({ from: 'user', text });
  chat.typing = true;
  renderChat();
  let reply;
  try { reply = chatAnswer(text); } catch (e) { reply = botLine('fallback', CHAT_FALLBACK.fr.length); }
  chat.timer = setTimeout(() => {
    chat.typing = false;
    chat.msgs.push(reply);
    if (chat.msgs.length > 80) chat.msgs.splice(0, chat.msgs.length - 80);
    renderChat();
    Sound.sfx('click');
    if (!chat.open) $('chat-dot').classList.add('on');
  }, rand(450, 900));
}

function openChat(open) {
  chat.open = open;
  $('chat-panel').classList.toggle('hidden', !open);
  $('chat-toggle').setAttribute('aria-expanded', String(open));
  if (open) {
    $('chat-dot').classList.remove('on');
    if (!chat.intro) { chat.intro = true; chat.msgs.push({ from: 'bot', kind: 'intro' }); }
    renderChat();
    $('chat-input').focus();
  }
}

$('chat-toggle').addEventListener('click', () => { openChat(!chat.open); Sound.sfx('ghost'); });
$('chat-close').addEventListener('click', () => openChat(false));
$('chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('chat-input');
  sendChat(input.value);
  input.value = '';
});
// La zone de saisie grandit avec le texte, sans dépasser 110 px
function fitChatInput() {
  const el = $('chat-input');
  el.style.height = '40px';
  el.style.height = Math.min(110, Math.max(40, el.scrollHeight)) + 'px';
}
$('chat-input').addEventListener('input', fitChatInput);
// Entrée = envoyer, Maj+Entrée = nouvelle ligne (pour coller du code)
$('chat-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChat(e.target.value);
    e.target.value = '';
    fitChatInput();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && chat.open) { openChat(false); $('chat-toggle').focus(); }
});
$('chat-dot').classList.add('on');

/* =========================================================
   INIT
   ========================================================= */
resizeEcg();
updateScoreboard();
setLang(lang);
refreshTrack();
ecgFrame();
