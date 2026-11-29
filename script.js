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
    line: 'Ligne',
    errTag: 'ERREUR',
    warnTag: 'ALERTE',
    musicTip: 'Musique et sons (on/off)',
    bestGhost: 'Record Fantômes',
    g3Title: '👻 Attrape-Fantômes',
    g3Desc: 'Capture les fantômes avec ton rayon ! Évite les citrouilles piégées. 25 secondes.',
    ghostHint: 'Clique sur ▶ Démarrer, puis tire sur les fantômes 👻 🦇 🌟 (pas sur les 🎃 !)',
    ghostEnd: (s, best) => `Partie terminée ! Score : ${s}${best ? ' 🏆 Nouveau record !' : ''}`,
    bestPet: 'Record Bébé',
    g4Title: '🍼 Bébé Fantôme',
    g4Desc: "Nourris et amuse ton bébé fantôme pour qu'il devienne le Roi des Fantômes. S'il a trop faim, il meurt !",
    stage: 'Stade',
    hunger: '🍗 Ventre',
    joy: '💜 Joie',
    growth: '🌱 Croissance',
    foodBug: '🐛 Bug (+20)',
    foodCookie: '🍪 Cookie (+12, joie)',
    foodPotion: '🧪 Potion (+35, risquée)',
    play: '🎾 Jouer',
    petStart: '🥚 Faire éclore',
    petAgain: '🥚 Nouvel œuf',
    stages: ['Œuf', 'Bébé', 'Enfant', 'Ado', 'Adulte', 'Roi des Fantômes 👑'],
    petSay: {
      hatch: 'Bouh ? ... Maman ?!',
      hungry: "J'ai faiiiim ! 😫",
      starving: 'Je... disparais... vite à manger !',
      bored: "Je m'ennuie... joue avec moi !",
      happy: 'Bouh ! Je t\'aime ! 💜',
      yum: 'Miam ! Croustillant !',
      cookie: 'Un cookie ! Mon préféré !',
      potion: 'Glou glou... je me sens PUISSANT !',
      toxic: 'Beurk ! Potion périmée... 🤢',
      full: "Trop mangé... j'ai mal au ventre ! 🤢",
      play: 'Wiiii ! Encore !',
      tired: "Pas maintenant, je reprends mon souffle !",
      grow: 'Regarde ! J\'ai grandi !',
      paused: '💤 En pause (reviens vite !)'
    },
    petDead: (s, best, age) => `💀 Ton bébé fantôme est mort de faim après ${age} s... Score : ${s}${best ? ' 🏆 Nouveau record !' : ''}`,
    petWin: (s, best, age) => `👑 VICTOIRE ! Ton fantôme est devenu le Roi des Fantômes en ${age} s ! Score : ${s}${best ? ' 🏆 Nouveau record !' : ''}`,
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
    line: 'Line',
    errTag: 'ERROR',
    warnTag: 'WARNING',
    musicTip: 'Music and sounds (on/off)',
    bestGhost: 'Ghosts record',
    g3Title: '👻 Ghost Catcher',
    g3Desc: 'Zap the ghosts with your beam! Avoid the booby-trapped pumpkins. 25 seconds.',
    ghostHint: 'Hit ▶ Start, then shoot the ghosts 👻 🦇 🌟 (not the 🎃!)',
    ghostEnd: (s, best) => `Game over! Score: ${s}${best ? ' 🏆 New record!' : ''}`,
    bestPet: 'Baby record',
    g4Title: '🍼 Baby Ghost',
    g4Desc: 'Feed and entertain your baby ghost so it becomes the Ghost King. If it gets too hungry, it dies!',
    stage: 'Stage',
    hunger: '🍗 Tummy',
    joy: '💜 Joy',
    growth: '🌱 Growth',
    foodBug: '🐛 Bug (+20)',
    foodCookie: '🍪 Cookie (+12, joy)',
    foodPotion: '🧪 Potion (+35, risky)',
    play: '🎾 Play',
    petStart: '🥚 Hatch',
    petAgain: '🥚 New egg',
    stages: ['Egg', 'Baby', 'Child', 'Teen', 'Adult', 'Ghost King 👑'],
    petSay: {
      hatch: 'Boo? ... Mommy?!',
      hungry: "I'm sooo hungry! 😫",
      starving: "I'm... fading... food, quick!",
      bored: "I'm bored... play with me!",
      happy: 'Boo! I love you! 💜',
      yum: 'Yum! Crunchy!',
      cookie: 'A cookie! My favorite!',
      potion: 'Glug glug... I feel POWERFUL!',
      toxic: 'Yuck! Expired potion... 🤢',
      full: 'Too much food... tummy ache! 🤢',
      play: 'Wheee! Again!',
      tired: 'Not now, catching my breath!',
      grow: 'Look! I grew up!',
      paused: '💤 Paused (come back soon!)'
    },
    petDead: (s, best, age) => `💀 Your baby ghost starved to death after ${age} s... Score: ${s}${best ? ' 🏆 New record!' : ''}`,
    petWin: (s, best, age) => `👑 VICTORY! Your ghost became the Ghost King in ${age} s! Score: ${s}${best ? ' 🏆 New record!' : ''}`,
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
    if (btn.dataset.tab !== 'games') { stopBugGame(false); stopQuiz(false); stopGhost(false); }
    // Le bébé fantôme se met en pause hors de l'onglet (il ne meurt pas en ton absence)
    setPetPaused(btn.dataset.tab !== 'games');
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

function buildReport(text, py) {
  let score, tags, errors = [];
  if (py) {
    errors = lintPython(text);
    const nErr = errors.filter((e) => e.sev === 'error').length;
    const nWarn = errors.length - nErr;
    // Code correct (aucune erreur) : 100 %, moins 5 par alerte éventuelle
    score = nErr
      ? Math.max(0, Math.min(89, 100 - nErr * 12 - nWarn * 5 + rand(-3, 3)))
      : Math.max(70, 100 - nWarn * 5);
    tags = [nErr ? 'py' : 'pyClean'];
  } else {
    ({ score, tags } = analyze(text));
  }
  return {
    subject: text.trim().replace(/\s+/g, ' ').slice(0, 80) + (text.trim().length > 80 ? '…' : ''),
    score,
    tags,
    py: !!py,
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

  // Section des erreurs Python
  const box = $('r-errors-box');
  if (r.py) {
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
    text += `\n${t('errorsTitle')}\n${lines.join('\n')}\n`;
  } else {
    box.classList.add('hidden');
  }

  // Verdict bien visible : CORRECT / INCORRECT
  const v = $('r-verdict');
  if (r.py) {
    const nErr = r.errors.filter((e) => e.sev === 'error').length;
    const nWarn = r.errors.length - nErr;
    let msg, cls;
    if (nErr) { msg = t('verdictKo')(nErr); cls = 'ko'; }
    else if (nWarn) { msg = t('verdictWarn')(nWarn); cls = 'warn'; }
    else { msg = t('verdictOk'); cls = 'ok'; }
    if (r.auto) msg += '\n' + t('pyAuto');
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
$('run-btn').addEventListener('click', () => {
  if (analyzing) return;
  const text = $('input').value;
  if (!text.trim()) { alert(t('empty')); return; }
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
});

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
  return hits >= 2 && braceLines <= 1 && !jsWords;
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
  let auto = false;
  if (!$('py-mode').checked && looksLikePython(text)) { $('py-mode').checked = true; auto = true; }
  lastReport = buildReport(text, $('py-mode').checked);
  lastReport.auto = auto;
  renderReport(lastReport, true);
  if (lastReport.py) Sound.sfx(lastReport.errors.some((e) => e.sev === 'error') ? 'bad' : 'fanfare');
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
let bestPet = parseInt(store.get('bestPet', '0'), 10) || 0;

function updateScoreboard() {
  $('global-score').textContent = globalScore;
  $('best-bugs').textContent = bestBugs;
  $('best-quiz').textContent = bestQuiz;
  $('best-ghost').textContent = bestGhost;
  $('best-pet').textContent = bestPet;
}

function addGlobal(n) {
  globalScore += Math.max(0, n);
  store.set('globalScore', globalScore);
  updateScoreboard();
}

$('reset-btn').addEventListener('click', () => {
  globalScore = 0; bestBugs = 0; bestQuiz = 0; bestGhost = 0; bestPet = 0;
  store.set('globalScore', 0); store.set('bestBugs', 0); store.set('bestQuiz', 0); store.set('bestGhost', 0); store.set('bestPet', 0);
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
  if (typeof refreshPetTexts === 'function') refreshPetTexts();
  updateMusicBtn();
}

/* =========================================================
   INIT
   ========================================================= */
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
const PY_WARN = new Set(['eqNone', 'bareExcept', 'mutableDefault', 'semicolon', 'infiniteLoop', 'strPlusInt', 'undefinedName']);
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
    undefinedName: (n) => `Nom « ${n} » jamais défini : NameError probable (faute de frappe ? import manquant ?).`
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
    undefinedName: (n) => `Name « ${n} » is never defined: probable NameError (typo? missing import?).`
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
   JEU 4 : BÉBÉ FANTÔME (nourrir pour le faire grandir)
   ========================================================= */
// Index des stades : 0 œuf, 1 bébé, 2 enfant, 3 ado, 4 adulte, 5 roi
const PET_GROW_AT = [0, 0, 40, 100, 180, 280];   // croissance nécessaire pour atteindre le stade
const PET_SIZE = [44, 50, 72, 96, 120, 140];       // taille en px
const PET_HUNGER_DECAY = [0, 5, 6, 7.5, 9, 0];     // points de ventre perdus par seconde
const PET_JOY_DECAY = [0, 3, 3.5, 4, 5, 0];        // points de joie perdus par seconde
const PET_FOODS = {
  bug: { hunger: 20, joy: 2, cd: 600, emoji: '🐛', say: 'yum' },
  cookie: { hunger: 12, joy: 10, cd: 1000, emoji: '🍪', say: 'cookie' },
  potion: { hunger: 35, joy: 0, cd: 3000, emoji: '🧪', say: 'potion' }
};
const PET_PLAY_CD = 1500;

const pet = {
  running: false, paused: false, started: false,
  hunger: 100, joy: 100, growth: 0, stage: 0, age: 0,
  last: 0, tick: null, cd: {}, bubbleT: null, bubbleUntil: 0, alarmAt: 0, sayAt: 0
};
const petEl = $('pet');
const petFoodBtns = Array.from(document.querySelectorAll('[data-food]'));

function petSay(key, ms) {
  const b = $('pet-bubble');
  b.textContent = t('petSay')[key];
  b.classList.add('show');
  clearTimeout(pet.bubbleT);
  pet.bubbleUntil = Date.now() + (ms || 1800);
  pet.bubbleT = setTimeout(() => b.classList.remove('show'), ms || 1800);
}

function petButtons(on) {
  petFoodBtns.forEach((b) => { b.disabled = !on || Date.now() < (pet.cd[b.dataset.food] || 0); });
  $('pet-play').disabled = !on || Date.now() < (pet.cd.play || 0);
}

function petCooldown(key, ms, btn) {
  pet.cd[key] = Date.now() + ms;
  btn.disabled = true;
  setTimeout(() => { if (pet.running && !pet.paused) btn.disabled = false; }, ms);
}

function petRender() {
  const h = Math.max(0, pet.hunger), j = Math.max(0, pet.joy);
  $('pet-hunger').style.width = h + '%';
  $('pet-joy').style.width = j + '%';
  $('pet-hunger').classList.toggle('low', h < 25);
  $('pet-joy').classList.toggle('low', j < 20);
  $('pet-hunger-v').textContent = Math.round(h);
  $('pet-joy-v').textContent = Math.round(j);
  // Progression vers le stade suivant
  const s = pet.stage;
  const from = PET_GROW_AT[s] || 0;
  const to = PET_GROW_AT[Math.min(5, s + 1)];
  const pct = s >= 5 ? 100 : Math.min(100, ((pet.growth - from) / Math.max(1, to - from)) * 100);
  $('pet-growth').style.width = pct + '%';
  $('pet-growth-v').textContent = Math.floor(pet.growth);
  $('pet-age').textContent = Math.floor(pet.age);
  $('pet-stage').textContent = t('stages')[s];
  petEl.style.setProperty('--pet-size', PET_SIZE[s] + 'px');
  petEl.classList.toggle('hungry', pet.running && h < 25);
}

function petCrumb(emoji) {
  const c = document.createElement('div');
  c.className = 'crumb';
  c.textContent = emoji;
  c.style.left = 'calc(50% + ' + rand(-30, 30) + 'px)';
  c.style.top = '45%';
  $('pet-room').appendChild(c);
  setTimeout(() => c.remove(), 650);
}

function petChomp() {
  petEl.classList.remove('eat');
  void petEl.offsetWidth;
  petEl.classList.add('eat');
  setTimeout(() => petEl.classList.remove('eat'), 360);
}

function petScore(win) {
  return Math.floor(pet.growth) + (win ? 200 : 0);
}

function startPet() {
  stopPetTimer();
  Object.assign(pet, {
    running: true, paused: false, started: true,
    hunger: 80, joy: 80, growth: 0, stage: 1, age: 0,
    last: Date.now(), cd: {}, alarmAt: 0, sayAt: Date.now() + 4000
  });
  petEl.className = 'pet';
  petEl.textContent = '👻';
  $('pet-result').textContent = '';
  $('pet-start').disabled = true;
  petButtons(true);
  petSay('hatch', 2200);
  Sound.sfx('grow');
  petRender();
  pet.tick = setInterval(petStep, 200);
}

function stopPetTimer() {
  clearInterval(pet.tick);
  pet.tick = null;
}

function petStep() {
  if (!pet.running || pet.paused) return;
  const now = Date.now();
  const dt = Math.min(0.5, (now - pet.last) / 1000);
  pet.last = now;
  pet.age += dt;
  const s = pet.stage;

  // La faim s'aggrave quand le fantôme est triste
  const sadFactor = pet.joy <= 0 ? 1.5 : 1;
  pet.hunger -= PET_HUNGER_DECAY[s] * sadFactor * dt;
  pet.joy = Math.max(0, pet.joy - PET_JOY_DECAY[s] * dt);

  // Croissance seulement s'il est nourri ; plus vite s'il est aussi heureux
  let g = 0;
  if (pet.hunger >= 35 && pet.joy >= 25) g = 4 + (pet.hunger > 70 && pet.joy > 70 ? 3 : 0);
  else if (pet.hunger >= 35) g = 1;
  pet.growth += g * dt;

  if (pet.hunger <= 0) { pet.hunger = 0; petRender(); return endPet(false); }

  // Passage au stade suivant
  if (s < 5 && pet.growth >= PET_GROW_AT[s + 1]) {
    pet.stage++;
    if (pet.stage === 5) { petRender(); return endPet(true); }
    petSay('grow', 1800);
    Sound.sfx('grow');
  }

  // Alertes
  if (pet.hunger < 25 && now > pet.alarmAt) { Sound.sfx('alarm'); pet.alarmAt = now + 2000; }
  if (now > pet.sayAt && now > pet.bubbleUntil) {
    if (pet.hunger < 15) petSay('starving');
    else if (pet.hunger < 35) petSay('hungry');
    else if (pet.joy < 25) petSay('bored');
    else if (pet.hunger > 70 && pet.joy > 70 && Math.random() < 0.4) petSay('happy');
    pet.sayAt = now + 3000;
  }
  petRender();
}

function feedPet(kind, btn) {
  if (!pet.running || pet.paused || Date.now() < (pet.cd[kind] || 0)) return;
  const F = PET_FOODS[kind];
  petCooldown(kind, F.cd, btn);
  petCrumb(F.emoji);
  petChomp();
  if (pet.hunger > 90) {
    // Trop nourri : indigestion
    pet.joy = Math.max(0, pet.joy - 12);
    pet.hunger = Math.min(100, pet.hunger + F.hunger / 3);
    petSay('full');
    Sound.sfx('bad');
  } else if (kind === 'potion' && Math.random() < 0.25) {
    // Potion périmée
    pet.joy = Math.max(0, pet.joy - 20);
    pet.hunger = Math.max(1, pet.hunger - 5);
    petSay('toxic');
    Sound.sfx('bad');
  } else {
    pet.hunger = Math.min(100, pet.hunger + F.hunger);
    pet.joy = Math.min(100, pet.joy + F.joy);
    if (kind === 'potion') pet.growth += 5;
    petSay(F.say, 1300);
    Sound.sfx('eat');
  }
  petRender();
}

function playPet() {
  if (!pet.running || pet.paused || Date.now() < (pet.cd.play || 0)) return;
  petCooldown('play', PET_PLAY_CD, $('pet-play'));
  pet.joy = Math.min(100, pet.joy + 18);
  pet.hunger = Math.max(1, pet.hunger - 7);
  petCrumb('🎾');
  petSay('play', 1200);
  Sound.sfx('good');
  petRender();
}

function endPet(win) {
  pet.running = false;
  stopPetTimer();
  petButtons(false);
  $('pet-start').disabled = false;
  $('pet-bubble').classList.remove('show');
  const score = petScore(win);
  const isBest = score > bestPet;
  if (isBest) { bestPet = score; store.set('bestPet', bestPet); }
  addGlobal(score);
  pet.result = { win, score, isBest, age: Math.floor(pet.age) };
  if (win) {
    petEl.className = 'pet king';
    petEl.textContent = '👻';
    Sound.sfx('fanfare');
  } else {
    petEl.className = 'pet dead';
    petEl.textContent = '👻';
    Sound.sfx('die');
  }
  refreshPetTexts();
}

function setPetPaused(p) {
  if (!pet.running || pet.paused === p) return;
  pet.paused = p;
  pet.last = Date.now();
  petButtons(!p);
  if (p) petSay('paused', 60000);
  else $('pet-bubble').classList.remove('show');
}

function refreshPetTexts() {
  $('pet-start').textContent = pet.started ? t('petAgain') : t('petStart');
  const r = pet.result;
  if (r && !pet.running) {
    $('pet-result').textContent = (r.win ? t('petWin') : t('petDead'))(r.score, r.isBest, r.age);
  }
  petRender();
}

petFoodBtns.forEach((b) => b.addEventListener('click', () => feedPet(b.dataset.food, b)));
$('pet-play').addEventListener('click', playPet);
$('pet-start').addEventListener('click', startPet);
// Pause aussi quand l'onglet du navigateur est caché
document.addEventListener('visibilitychange', () => {
  if (document.hidden) setPetPaused(true);
  else if ($('tab-games').classList.contains('active')) setPetPaused(false);
});

/* =========================================================
   INIT
   ========================================================= */
resizeEcg();
updateScoreboard();
setLang(lang);
refreshTrack();
ecgFrame();
