
// sample questions (top-level so startQuiz can access them)
const SAMPLE_QUESTIONS = [
  { text: 'What is the translation of "Bonjour"?', choices: ['Good night','Hello','Please','Thanks'], correct: 1 },
  { text: 'What is the translation of "Pomme"?', choices: ['Apple','Pear','Bread','Cheese'], correct: 0 },
  { text: 'What is the translation of "Merci"?', choices: ['Sorry','Please','Thank you','Yes'], correct: 2 },
  { text: 'What is the translation of "Au revoir"?', choices: ['Goodbye','Hello','Please','Thanks'], correct: 0 },
  { text: 'What is the translation of "S’il vous plaît"?', choices: ['Sorry','Please','Thanks','Goodbye'], correct: 1 },
  { text: 'What is the translation of "Chat"?', choices: ['Dog','Cat','Bird','Fish'], correct: 1 },
  { text: 'What is the translation of "Chien"?', choices: ['Dog','Cat','Bird','Fish'], correct: 0 },
  { text: 'What is the translation of "Oiseau"?', choices: ['Dog','Cat','Bird','Fish'], correct: 2 },
  { text: 'What is the translation of "Poisson"?', choices: ['Dog','Cat','Bird','Fish'], correct: 3 },
  { text: 'What is the translation of "Maison"?', choices: ['House','Car','Tree','Street'], correct: 0 }
];

let state = {
  questions: [],
  current: 0,
  correct: 0,
  xp: 0,
  lives: 5
};

function startQuiz(level){

  state.questions = SAMPLE_QUESTIONS.slice(0,10);

  state.current = 0;
  state.correct = 0;

  document.getElementById("quiz").classList.remove("hidden");
  document.querySelector(".quiz-setup").classList.add("hidden");

  renderQuestion();
}

function renderQuestion(){

  const q = state.questions[state.current];

  document.getElementById("question").textContent = q.text;

  document.getElementById("qIndex").textContent =
  state.current + 1;

  document.getElementById("qTotal").textContent =
  state.questions.length;

  const choices = document.getElementById("choices");

  choices.innerHTML = "";

  q.choices.forEach((choice,index)=>{

    const btn = document.createElement("button");

    btn.className = "option-btn";

    btn.textContent = choice;

    btn.onclick = ()=>checkAnswer(index);

    choices.appendChild(btn);

  });

}

// --- Helper functions (ensure they exist and are safe) ---
function awardXp(amount){
  state.xp = (state.xp || 0) + (amount || 0);
  const el = document.getElementById('xpValue');
  if(el) el.textContent = state.xp;
  // show floating popup if possible
  try{ showXpPopup && showXpPopup(`+${amount}`); }catch(e){}
}

function showXpPopup(text){
  try{
    const p = document.createElement('div');
    p.className = 'xp-popup'; p.textContent = text;
    document.body.appendChild(p);
    const badge = document.getElementById('xpBadge');
    if(badge){
      const r = badge.getBoundingClientRect();
      p.style.left = (r.left + r.width/2) + 'px';
      p.style.top = (r.top - 8) + 'px';
      p.style.transform = 'translateX(-50%)';
    } else {
      p.style.left = '50%'; p.style.top = '12%'; p.style.transform = 'translateX(-50%)';
    }
    requestAnimationFrame(()=>p.classList.add('animate'));
    setTimeout(()=>p.remove(), 1150);
  }catch(e){/* silent */}
}

function decrementLife(){
  state.lives = Math.max(0, (state.lives||0) - 1);
  const el = document.getElementById('livesCount');
  if(el) el.textContent = state.lives;
  if(state.lives === 0){
    setTimeout(()=>{
      alert('Out of lives! Retry level.');
      state.lives = 5;
      const el2 = document.getElementById('livesCount'); if(el2) el2.textContent = state.lives;
      // restart current level (or level input)
      const lvl = Number((document.getElementById('level')||{}).value) || 1;
      startQuiz(lvl);
    }, 300);
  }
}

function finishQuiz(){
  try{ const qEl = document.getElementById('quiz'); if(qEl) qEl.classList.add('hidden'); }catch(e){}
  try{ const rEl = document.getElementById('results'); if(rEl) rEl.classList.remove('hidden'); }catch(e){}
  try{ const s = document.getElementById('score'); if(s) s.textContent = `Score: ${state.correct} / ${state.questions.length}`; }catch(e){}
  // award finish XP
  awardXp(50);
  if(state.correct === state.questions.length) awardXp(100);
  // confetti + modal (if available)
  try{ if(window.triggerConfetti) triggerConfetti({count:80}); }catch(e){}
  try{ if(window.showLevelUp){
    showLevelUp({title:'Level Complete!', subtitle:`You scored ${state.correct}/${state.questions.length}`, xpGain:50 + (state.correct===state.questions.length?100:0), xpCap:200, onContinue: ()=>{
      window.location.href = 'index.html';
    }});
  }}catch(e){}
}

// Hook start button if present (defensive)
const startBtn = document.getElementById('start');
if(startBtn && !startBtn._hasQuizHandler){
  startBtn.addEventListener('click', ()=>{
    const level = Number((document.getElementById('level')||{}).value) || 1;
    startQuiz(level);
  });
  startBtn._hasQuizHandler = true;
}

function checkAnswer(index){

  const q = state.questions[state.current];

  const feedback =
  document.getElementById("feedback");

  if(index === q.correct){

    feedback.innerHTML =
    "✅ Correct! +10 XP";

    state.correct++;

    awardXp(10);

  }else{

    feedback.innerHTML =
    "❌ Wrong! Correct answer: " +
    q.choices[q.correct];

    decrementLife();
  }

  document.getElementById("next")
  .classList.remove("hidden");

}

document.getElementById("next")
.addEventListener("click",()=>{

  state.current++;

  document.getElementById("feedback")
  .innerHTML = "";

  document.getElementById("next")
  .classList.add("hidden");

  if(state.current >= state.questions.length){

    finishQuiz();

  }else{

    renderQuestion();

  }
});
const questions = [

{
question:"What does Bonjour mean?",
options:["Hello","Dog","Book","Water"],
answer:"Hello"
},

{
question:"What does Merci mean?",
options:["Thank you","Goodbye","School","Food"],
answer:"Thank you"
},

{
question:"What does Chat mean?",
options:["Cat","Dog","House","Car"],
answer:"Cat"
},

{
question:"What does Chien mean?",
options:["Dog","Bird","Fish","Horse"],
answer:"Dog"
},

{
question:"What does Pomme mean?",
options:["Apple","Orange","Milk","Bread"],
answer:"Apple"
}

];


let currentQuestion = 0;
let score = 0;


function showQuestion(){


let q = questions[currentQuestion];


document.getElementById("question").innerHTML =
q.question;


document.getElementById("qIndex").innerHTML =
currentQuestion + 1;


let choices =
document.getElementById("choices");


choices.innerHTML="";


q.options.forEach(option=>{


let button=document.createElement("button");


button.className="option-btn";


button.innerHTML=option;


button.onclick=function(){


if(option==q.answer){


button.classList.add("correct");

score++;


}else{


button.classList.add("wrong");


}


document.querySelectorAll(".option-btn")
.forEach(b=>b.disabled=true);


document.getElementById("next")
.classList.remove("hidden");


}


choices.appendChild(button);


});


}



document.getElementById("next").onclick=function(){


currentQuestion++;


if(currentQuestion < questions.length){


showQuestion();


document.getElementById("next")
.classList.add("hidden");


}

else{


document.getElementById("question").innerHTML=
"🏆 Quiz Finished";


document.getElementById("choices").innerHTML=
"Score: "+score+"/"+questions.length;


document.getElementById("next")
.classList.add("hidden");


}


}



document.getElementById("start").onclick=function(){


document.querySelector(".quiz-setup")
.style.display="none";


document.getElementById("quiz")
.classList.remove("hidden");


showQuestion();


};