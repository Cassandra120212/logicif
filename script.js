const levels = [
  {
    title: "Entrada a la fiesta",
    emoji: "🎉",
    character: "🌷",
    target: "🏰",
    description: "La puerta se abre solo si la edad es de 15 años o más.",
    variables: { edad: 16 },
    tests: [
      { vars: { edad: 16 }, expected: true },
      { vars: { edad: 15 }, expected: true },
      { vars: { edad: 12 }, expected: false }
    ],
    requiredVars: ["edad"],
    hint: "Compara la variable edad con 15. Recuerda que “mayor o igual” se escribe >=."
  },
  {
    title: "Pulsera del concierto",
    emoji: "🎟️",
    character: "💃",
    target: "🎤",
    description: "Puede pasar solo si tiene pulsera.",
    variables: { pulsera: true },
    tests: [
      { vars: { pulsera: true }, expected: true },
      { vars: { pulsera: false }, expected: false }
    ],
    requiredVars: ["pulsera"],
    hint: "Cuando una variable ya vale true o false, puedes usarla directamente como condición."
  },
  {
    title: "Puerta secreta",
    emoji: "🚪",
    character: "🦊",
    target: "🔓",
    description: "La puerta se abre si tiene llave Y no está bloqueada.",
    variables: { llave: true, bloqueada: false },
    tests: [
      { vars: { llave: true, bloqueada: false }, expected: true },
      { vars: { llave: true, bloqueada: true }, expected: false },
      { vars: { llave: false, bloqueada: false }, expected: false },
      { vars: { llave: false, bloqueada: true }, expected: false }
    ],
    requiredVars: ["llave", "bloqueada"],
    hint: "Necesitas usar && para unir dos condiciones. Para decir “no bloqueada”, usa !bloqueada."
  },
  {
    title: "Nivel desbloqueado",
    emoji: "🎮",
    character: "🐱",
    target: "⭐",
    description: "El nivel se desbloquea si tiene 100 puntos o más.",
    variables: { puntos: 120 },
    tests: [
      { vars: { puntos: 120 }, expected: true },
      { vars: { puntos: 100 }, expected: true },
      { vars: { puntos: 80 }, expected: false }
    ],
    requiredVars: ["puntos"],
    hint: "Compara puntos con 100. Usa >= si 100 también debe contar."
  },
  {
    title: "Biblioteca mágica",
    emoji: "📚",
    character: "🧚‍♀️",
    target: "📖",
    description: "Puede entrar si NO tiene multa.",
    variables: { multa: false },
    tests: [
      { vars: { multa: false }, expected: true },
      { vars: { multa: true }, expected: false }
    ],
    requiredVars: ["multa"],
    hint: "El signo ! cambia true a false y false a true. Entonces “no tiene multa” es !multa."
  },
  {
    title: "Club de programación",
    emoji: "💻",
    character: "🐝",
    target: "💎",
    description: "Entra al club si tiene 13 años o más Y trajo computadora.",
    variables: { edad: 14, computadora: true },
    tests: [
      { vars: { edad: 14, computadora: true }, expected: true },
      { vars: { edad: 13, computadora: true }, expected: true },
      { vars: { edad: 12, computadora: true }, expected: false },
      { vars: { edad: 16, computadora: false }, expected: false }
    ],
    requiredVars: ["edad", "computadora"],
    hint: "Primero compara edad con 13. Luego une eso con computadora usando &&."
  },
  {
    title: "Jardín protegido",
    emoji: "🌻",
    character: "🐰",
    target: "🌼",
    description: "La flor crece si hay sol Y NO está lloviendo.",
    variables: { sol: true, llueve: false },
    tests: [
      { vars: { sol: true, llueve: false }, expected: true },
      { vars: { sol: true, llueve: true }, expected: false },
      { vars: { sol: false, llueve: false }, expected: false },
      { vars: { sol: false, llueve: true }, expected: false }
    ],
    requiredVars: ["sol", "llueve"],
    hint: "La condición necesita dos partes: sol y no lluvia. Usa && y !."
  },
  {
    title: "Código secreto",
    emoji: "🔐",
    character: "🦄",
    target: "💌",
    description: "El cofre se abre solo si la palabra es exactamente \"flor\".",
    variables: { palabra: "flor" },
    tests: [
      { vars: { palabra: "flor" }, expected: true },
      { vars: { palabra: "rosa" }, expected: false },
      { vars: { palabra: "Flor" }, expected: false }
    ],
    requiredVars: ["palabra"],
    hint: "Para comparar texto usa == y escribe el texto entre comillas: \"flor\"."
  },
  {
    title: "Entrada del equipo",
    emoji: "🫶",
    character: "🐼",
    target: "🎀",
    description: "Pasa si trae playera rosa Y NO llegó tarde.",
    variables: { playera: "rosa", tarde: false },
    tests: [
      { vars: { playera: "rosa", tarde: false }, expected: true },
      { vars: { playera: "azul", tarde: false }, expected: false },
      { vars: { playera: "rosa", tarde: true }, expected: false },
      { vars: { playera: "azul", tarde: true }, expected: false }
    ],
    requiredVars: ["playera", "tarde"],
    hint: "Compara playera con \"rosa\" y después agrega que no llegó tarde usando && y !."
  },
  {
    title: "Reto final",
    emoji: "🏆",
    character: "👩‍💻",
    target: "🌟",
    description: "Gana si tiene 50 puntos o más, tiene insignia Y NO está suspendida.",
    variables: { puntos: 75, insignia: true, suspendida: false },
    tests: [
      { vars: { puntos: 75, insignia: true, suspendida: false }, expected: true },
      { vars: { puntos: 50, insignia: true, suspendida: false }, expected: true },
      { vars: { puntos: 49, insignia: true, suspendida: false }, expected: false },
      { vars: { puntos: 80, insignia: false, suspendida: false }, expected: false },
      { vars: { puntos: 80, insignia: true, suspendida: true }, expected: false }
    ],
    requiredVars: ["puntos", "insignia", "suspendida"],
    hint: "Son tres condiciones juntas. Usa && dos veces y usa ! para suspendida."
  }
];

let current = 0;
let completed = new Set();
let stars = 0;

const levelMap = document.getElementById("levelMap");
const levelNumber = document.getElementById("levelNumber");
const totalLevels = document.getElementById("totalLevels");
const title = document.getElementById("title");
const sceneEmoji = document.getElementById("sceneEmoji");
const scene = document.getElementById("scene");
const character = document.getElementById("character");
const target = document.getElementById("target");
const description = document.getElementById("description");
const variablesBox = document.getElementById("variables");
const answer = document.getElementById("answer");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");
const starsBox = document.getElementById("stars");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const hintBtn = document.getElementById("hintBtn");
const resetBtn = document.getElementById("resetBtn");
const confetti = document.getElementById("confetti");

totalLevels.textContent = levels.length;

function makeMap(){
  levelMap.innerHTML = "";
  for(let i = 0; i < levels.length; i++){
    const btn = document.createElement("button");
    btn.className = "level-dot";
    btn.textContent = completed.has(i) ? "⭐ " + (i + 1) : i + 1;
    btn.type = "button";

    if(i === current){
      btn.classList.add("active");
    }

    if(completed.has(i)){
      btn.classList.add("done");
    }

    btn.addEventListener("click", () => {
      current = i;
      loadLevel();
    });

    levelMap.appendChild(btn);
  }
}

function showVariables(vars){
  let text = "";
  const names = Object.keys(vars);

  for(let i = 0; i < names.length; i++){
    const name = names[i];
    const value = vars[name];

    if(typeof value === "string"){
      text += "let " + name + " = \"" + value + "\";";
    }else{
      text += "let " + name + " = " + value + ";";
    }

    if(i < names.length - 1){
      text += "\n";
    }
  }

  variablesBox.textContent = text;
}

function loadLevel(){
  const level = levels[current];

  levelNumber.textContent = current + 1;
  title.textContent = level.title;
  sceneEmoji.textContent = level.emoji;
  character.textContent = level.character;
  target.textContent = level.target;
  description.textContent = level.description;
  showVariables(level.variables);

  answer.value = "";
  nextBtn.classList.add("hidden");
  checkBtn.classList.remove("hidden");
  feedback.className = "feedback";
  feedback.textContent = "Escribe una condición y presiona comprobar.";
  scene.className = "scene";

  progressBar.style.width = ((current) / levels.length * 100) + "%";
  makeMap();
  answer.focus();
}

function cleanExpression(text){
  return text.trim();
}

function containsForbidden(text){
  const forbiddenWords = [
    "function", "while", "for", "switch", "return", "console",
    "alert", "prompt", "document", "window", "eval", "new",
    "=>", "{", "}", "[", "]", ";", "`"
  ];

  const lower = text.toLowerCase();

  for(let i = 0; i < forbiddenWords.length; i++){
    if(lower.includes(forbiddenWords[i])){
      return "Solo escribe la condición, no el if completo ni código extra.";
    }
  }

  if(text.includes("||")){
    return "Todavía no usamos OR. En este juego no necesitas ||.";
  }

  if(text.includes(" or ") || text.includes(" OR ")){
    return "En JavaScript OR se escribe ||, pero este juego todavía no usa OR.";
  }

  if(text.includes(" and ") || text.includes(" AND ")){
    return "En JavaScript AND se escribe &&.";
  }

  if(text.includes(" not ") || text.includes(" NOT ")){
    return "En JavaScript NOT se escribe con !.";
  }

  if(text.includes("&") && !text.includes("&&")){
    return "Casi: AND en JavaScript necesita dos signos: &&.";
  }

  const safeCharacters = /^[a-zA-Z0-9_ñÑáéíóúÁÉÍÓÚüÜ\s<>=!&()."']+$/;
  if(!safeCharacters.test(text)){
    return "Hay un símbolo raro. Usa variables, números, comillas y operadores como >=, ==, && o !.";
  }

  return "";
}

function usesRequiredVars(expr, requiredVars){
  for(let i = 0; i < requiredVars.length; i++){
    const name = requiredVars[i];
    const pattern = new RegExp("\\b" + name + "\\b");
    if(!pattern.test(expr)){
      return name;
    }
  }

  return "";
}

function evaluateExpression(expr, vars){
  const names = Object.keys(vars);
  const values = [];

  for(let i = 0; i < names.length; i++){
    values.push(vars[names[i]]);
  }

  const runner = new Function(...names, "return Boolean(" + expr + ");");
  return runner(...values);
}

function checkAnswer(){
  const level = levels[current];
  const expr = cleanExpression(answer.value);

  if(expr.length === 0){
    showError("Escribe algo dentro del paréntesis.");
    return;
  }

  const forbiddenMessage = containsForbidden(expr);
  if(forbiddenMessage){
    showError(forbiddenMessage);
    return;
  }

  const missingVar = usesRequiredVars(expr, level.requiredVars);
  if(missingVar){
    showError("Te falta usar la variable: " + missingVar + ".");
    return;
  }

  try{
    for(let i = 0; i < level.tests.length; i++){
      const result = evaluateExpression(expr, level.tests[i].vars);
      if(result !== level.tests[i].expected){
        showError("Todavía no. Tu condición no funciona en todos los casos.");
        return;
      }
    }
  }catch(error){
    showError("Hay un error de sintaxis. Revisa paréntesis, comillas y operadores.");
    return;
  }

  showSuccess();
}

function showSuccess(){
  if(!completed.has(current)){
    completed.add(current);
    stars++;
    starsBox.textContent = stars;
  }

  scene.className = "scene success";
  feedback.className = "feedback success";
  feedback.textContent = "✅ ¡Correcto! La condición funciona en todos los casos.";
  progressBar.style.width = ((current + 1) / levels.length * 100) + "%";

  checkBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");

  makeMap();
  launchConfetti();

  if(current === levels.length - 1){
    nextBtn.textContent = "Terminar";
  }else{
    nextBtn.textContent = "Siguiente nivel";
  }
}

function showError(message){
  scene.className = "scene shake";
  feedback.className = "feedback error";
  feedback.textContent = "❌ " + message;

  setTimeout(() => {
    scene.className = "scene";
  }, 550);
}

function showHint(){
  const level = levels[current];
  feedback.className = "feedback hint";
  feedback.textContent = "💡 " + level.hint;
}

function goNext(){
  if(current < levels.length - 1){
    current++;
    loadLevel();
  }else{
    showFinalScreen();
  }
}

function showFinalScreen(){
  title.textContent = "¡Juego completado!";
  sceneEmoji.textContent = "🏆";
  character.textContent = "👩‍💻";
  target.textContent = "🌈";
  description.textContent = "Completaste todos los retos usando condiciones con comparaciones, && y !.";
  variablesBox.textContent = "¡Excelente trabajo!";
  answer.value = "";
  answer.placeholder = "terminado";
  answer.disabled = true;
  checkBtn.classList.add("hidden");
  nextBtn.classList.add("hidden");
  hintBtn.classList.add("hidden");
  feedback.className = "feedback success";
  feedback.textContent = "🌸 Ya puedes escribir condiciones más claras en JavaScript.";
  scene.className = "scene success";
  progressBar.style.width = "100%";
  makeMap();
  launchConfetti();
}

function launchConfetti(){
  const pieces = ["🌸","✨","⭐","💗","🎉","🌷","💜"];

  for(let i = 0; i < 42; i++){
    const span = document.createElement("span");
    span.className = "confetti-piece";
    span.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDelay = Math.random() * .25 + "s";
    span.style.fontSize = (Math.random() * 1.1 + .9) + "rem";
    confetti.appendChild(span);

    setTimeout(() => {
      span.remove();
    }, 1700);
  }
}

function insertChip(value){
  const start = answer.selectionStart;
  const end = answer.selectionEnd;
  const before = answer.value.slice(0, start);
  const after = answer.value.slice(end);

  let insert = value;

  if(value === "&&"){
    insert = " && ";
  }

  answer.value = before + insert + after;
  answer.focus();

  const cursor = before.length + insert.length;
  answer.setSelectionRange(cursor, cursor);
}

document.querySelectorAll("[data-chip]").forEach((chip) => {
  chip.addEventListener("click", () => {
    insertChip(chip.dataset.chip);
  });
});

checkBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", goNext);
hintBtn.addEventListener("click", showHint);

answer.addEventListener("keydown", (event) => {
  if(event.key === "Enter"){
    checkAnswer();
  }
});

resetBtn.addEventListener("click", () => {
  current = 0;
  completed = new Set();
  stars = 0;
  starsBox.textContent = "0";
  hintBtn.classList.remove("hidden");
  answer.disabled = false;
  loadLevel();
});

loadLevel();
