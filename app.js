const STORAGE_KEY = "ai-academy-progress-v1";
const progressSchemaVersion = 2;

/* Mix multiple-choice options so the correct answer is not tied to a fixed letter. */
function shuffleQuestionOptions(item,key="choices",correctKey="correct"){
 const options=item[key];
 if(!Array.isArray(options)||options.length<2||item._optionsMixed)return item;
 const correct=options[item[correctKey]];
 const mixed=options.map((value,index)=>({value,index,sort:Math.random()})).sort((a,b)=>a.sort-b.sort);
 item[key]=mixed.map(entry=>entry.value);
 item[correctKey]=mixed.findIndex(entry=>entry.value===correct);
 item._optionsMixed=true;
 return item;
}

const lessonContent = {
  fundamentals:{title:"How AI Learns",eyebrow:"CHAPTER 01 / THE FOUNDATIONS",intro:"We’ll look at what AI does, how it learns, and why it can make mistakes.",sections:[["What Is AI?","AI is software that can do jobs we often think of as human skills. It can recognize objects in pictures, translate languages, recommend music, or answer questions. Different AI tools are built for different jobs. A photo app might sort pictures by what is in them, while a writing tool might suggest words for a message. They can seem clever, but they are still software working on a specific task. AI is not a person. It follows instructions and finds patterns in the data it was trained on. It does not have feelings or real-world experience, even when its answers sound natural."],["How Does Machine Learning Work?","Machine learning is one way to build AI. People give a model lots of examples, called data, and it looks for patterns. The data might be words, numbers, sounds, or pictures. The model uses what it finds to make guesses about new examples. During training, the model compares its guesses with examples and adjusts how it looks for patterns. It is not learning exactly like a student in class; it is changing its settings based on the examples it receives. For example, people could show it pictures labeled “cat” and “not a cat.” The model looks for patterns in the pictures, then guesses whether a new picture shows a cat. It can still get it wrong, especially if the picture is blurry or unlike the ones it saw before."],["What Is Generative AI?","Generative AI makes things like text, pictures, music, or computer code. A text tool looks at patterns in the writing it learned from and guesses what words might come next after your prompt. That is different from looking up a page that already exists. A generative tool creates a new response, so it may put together an answer that sounds reasonable without checking whether every detail is true. An AI answer can sound sure and still be wrong. It might make up a fact or a source, or leave out something important. Use its answer as a starting point, then check it before relying on it. It can help you brainstorm or get an explanation, but it should not replace learning the topic for yourself."]],question:"A model is trained using many labeled pictures of cats and dogs. What is the main purpose of training?",answers:["To memorize the exact order of the pictures","To learn patterns that can help classify new pictures","To guarantee every future prediction is correct"],correct:1,questions:[
  {prompt:"Which sounds like something AI can do?",answers:["Find patterns and make predictions","Think and feel like a person","Get every answer right"],correct:0,explain:"AI can recognize patterns and make predictions, but it is software—not a person—and it can make mistakes."},
  {prompt:"Why test a model with new examples?",answers:["To add those examples to its training set","To see if it can find patterns in examples it has not seen","To give the model human experiences"],correct:1,explain:"Separate test examples help us check whether a model can work with information it did not train on."},
  {prompt:"An AI explains something. What should you do?",answers:["Believe it if it sounds sure","Copy it without checking","Check important facts first"],correct:2,explain:"AI can sound confident and still be wrong. Check important facts before relying on an answer."}
 ],explain:"Training helps a model learn patterns from examples. It does not guarantee perfect predictions."},
  tools:{title:"Ask Better Questions",eyebrow:"CHAPTER 02 / PRACTICAL SKILLS",intro:"A useful AI prompt gives a system enough direction to understand what you need. Clear instructions and relevant context make it easier to get a useful response.",sections:[["Start with the task","Say exactly what you want the system to do. 'Explain photosynthesis' is clearer than 'Help me with science.'"],["Add context and audience","Explain why you need the information and who it is for. A middle-school explanation and a technical research summary require different levels of detail."],["Choose a useful format","Ask for a checklist, comparison table, short explanation, or step-by-step guide when a particular structure will help."],["Check the result","A confident-sounding response can still contain mistakes. Verify important facts with trustworthy sources and use your own judgment."]],question:"Which prompt gives the clearest direction?",answers:["Tell me something interesting","Help with my project","Explain how solar panels work in five simple steps for a ninth-grade science presentation"],correct:2,questions:[
  {prompt:"Which prompt gives an AI the clearest direction?",answers:["Tell me something interesting","Help with my project","Explain how solar panels work in five simple steps for a ninth-grade science presentation"],correct:2,explain:"A strong prompt identifies the task, audience, and format."},
  {prompt:"Why should you include context in a prompt?",answers:["It helps the system understand what the response is for","It guarantees the answer is correct","It makes the model learn your prompt permanently"],correct:0,explain:"Context helps tailor the response to your goal, but it does not guarantee accuracy."},
  {prompt:"What should you do with an important AI-generated claim?",answers:["Trust it if it sounds professional","Verify it with reliable sources","Assume the first answer is always best"],correct:1,explain:"Clear prompts improve direction; checking the result is still your responsibility."}
 ],explain:"The third prompt identifies the task, audience, and output format."},
  ethics:{title:"Use AI Responsibly",eyebrow:"CHAPTER 03 / RESPONSIBLE AI",intro:"Before using AI, think about who it affects, what you share, and whether its answers are right.",sections:[["Is It Fair?","AI learns from examples people choose or collect. If those examples leave some people out, the tool may work worse for them. It can also repeat unfair patterns found in the examples. For example, if a tool has seen many pictures of one kind of face and very few pictures of others, it may be less reliable for the people it saw less often. This is one reason the examples used to train and test AI matter. If AI is used to help make a decision, ask who it helps and who it could hurt. A computer's answer is not automatically fair just because a computer gave it. People should check how the tool works and step in when its results cause problems."],["Privacy and Safety","What you type into an AI tool may be saved. Check whether your school allows the tool and what it says about privacy. Different tools can handle information differently, so do not assume a prompt stays private just because it is in a chat. Keep passwords, addresses, phone numbers, school records, and other private details out of your prompts. If you need an example, make up the names and details. Also avoid sharing private information about classmates, friends, or family members unless you have a clear reason and permission. If a tool asks for more personal information than it needs for your question, stop and check with a trusted adult before continuing."],["Accuracy and Academic Honesty","AI can get facts wrong, misunderstand you, or use old information. It can even make up a source that looks real. Check important claims with class notes, books, or reliable websites. Follow your teacher's rules and be honest about how you used AI. Make sure the work you hand in shows what you learned. If you cannot explain an answer in your own words, take time to understand it before you submit it. Some teachers may allow AI for brainstorming or practice but not for writing a finished assignment. The rules can be different from class to class, so check first and give credit or explain your use when your teacher asks you to."]],question:"A student receives a detailed AI answer for a research project. What should they do next?",answers:["Assume it is correct because it sounds confident","Verify important claims using reliable sources and follow class rules","Submit it without reviewing the content"],correct:1,questions:[
  {prompt:"Why might an AI tool be unfair to some people?",answers:["Its examples may leave people out or include unfair patterns","Computers are always fair automatically","Fairness only affects how a website looks"],correct:0,explain:"If training examples leave groups out or contain unfair patterns, the system may work less reliably for some people."},
  {prompt:"What should you leave out of a prompt?",answers:["Include your password so the tool knows it is you","Leave out private details about yourself and others","Add your home address for extra context"],correct:1,explain:"Keep passwords, addresses, school records, and other private details out of prompts. Do not share someone else's information without permission."},
  {prompt:"How should you use AI for homework?",answers:["Follow class rules and make sure the work is your own","Copy an answer and say you wrote all of it","Turn in the answer without reading or checking it"],correct:0,explain:"Follow your teacher's rules, verify important claims, and make sure submitted work reflects what you understand."}
 ],explain:"Responsible use includes fact-checking and following academic expectations."}
};
const facts=["AI systems learn patterns from data, but patterns are not the same as human understanding.","A model can perform very well on its training examples and still struggle with new situations.","A detailed prompt can help guide an AI response, but it cannot guarantee that the response is correct.","A dataset that leaves out important groups can lead to unfair or unreliable results.","Generative AI creates new content by using patterns learned during training."];
const badges=[["Pattern Spotter","Complete How AI Learns","◈","fundamentals"],["Prompt Pro","Complete Ask Better Questions","⌘","tools"],["Responsible Thinker","Complete Use AI Responsibly","◎","ethics"],["Model Trainer","Train the fruit classifier","▦","trainer"],["Prompt Architect","Build a complete prompt","✳","city-prompt"],["Fairness Investigator","Complete a bias investigation","◉","bias"]];
const achievementCatalog = badges;
let progress=loadProgress();let currentLesson="fundamentals";let questionIndex=0;let toastTimer;
function freshProgress(){return{schemaVersion:progressSchemaVersion,xp:0,completed:{},badges:[],history:[],bestClassifier:0,bestCityRun:0,missions:{},ownedThemes:["default"],activeTheme:"default"}}
function loadProgress(){try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));return saved&&typeof saved==="object"?{...freshProgress(),...saved}:freshProgress()}catch{return freshProgress()}}
function showToast(message){const toast=document.querySelector("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
function award(id,label,xp){if(progress.completed[id])return false;progress.completed[id]=true;progress.xp+=xp;progress.history.unshift({label,xp,date:new Date().toLocaleDateString()});if(progress.history.length>12)progress.history.length=12;saveProgress();cityUnlocks();renderMissions();showToast("+"+xp+" XP · "+label+" complete");return true}
function levelInfo(){const levels=[["Beginner",0],["Explorer",100],["Apprentice",250],["Analyst",450],["Innovator",700],["Specialist",1000],["Expert",1400],["AI Master",1900]];let index=0;for(let i=0;i<levels.length;i++)if(progress.xp>=levels[i][1])index=i;const next=levels[index+1];return{name:levels[index][0],number:index+1,next:next?next[0]: "Beyond mastery",target:next?next[1]:1900,base:levels[index][1]}}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]))}
function navigate(){const id=location.hash.slice(1)||"home";document.querySelectorAll(".page").forEach(page=>page.classList.toggle("active-page",page.id===id));document.querySelectorAll(".nav-link").forEach(link=>{const active=link.getAttribute("href")==="#"+id;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current")});document.querySelector("#main-nav")?.classList.remove("open");document.querySelector("#menu-toggle")?.setAttribute("aria-expanded","false");document.querySelector("#menu-toggle")?.setAttribute("aria-label","Menu");document.querySelector("#menu-toggle").textContent="☰ Menu";window.scrollTo({top:0,behavior:"smooth"})}
function openLesson(id){
 currentLesson=id;questionIndex=0;const lesson=lessonContent[id];location.hash="lesson";
 document.querySelector("#lesson-content").innerHTML='<div class="page-heading"><div class="eyebrow">'+lesson.eyebrow+'</div><h1>'+lesson.title+'.</h1><p>'+lesson.intro+'</p></div><div class="lesson-reading">'+lesson.sections.map((s,i)=>'<article class="panel"><span class="mini-label">SECTION 0'+(i+1)+'</span><h2>'+s[0]+'</h2><p>'+s[1]+'</p></article>').join("")+'</div><div id="lesson-lab" class="lesson-lab"></div><section class="workspace lesson-quiz" aria-labelledby="lesson-quiz-title"><div class="lesson-quiz-head"><div><span class="mini-label">CHAPTER KNOWLEDGE CHECK</span><h2 id="lesson-quiz-title">Put what you learned to the test.</h2><p id="lesson-quiz-count" aria-live="polite">Question 1 of '+lesson.questions.length+'</p></div><span class="lesson-quiz-score" id="lesson-quiz-score">0 / '+lesson.questions.length+' CORRECT</span></div><div class="lesson-quiz-track" id="lesson-quiz-track" aria-hidden="true">'+lesson.questions.map(()=>'<i></i>').join("")+'</div><div id="lesson-question"></div><div id="lesson-feedback" aria-live="polite"></div><button type="button" class="button button-outline hidden" id="next-lesson-question">Next question</button><button type="button" class="button button-primary" id="finish-lesson" disabled>Complete chapter · earn 25 XP</button></section>';
 renderLessonLab(id);renderLessonQuestion();
 document.querySelector("#finish-lesson").addEventListener("click",()=>{award(id,lesson.title,25);location.hash="explore"});
}
function renderLessonQuestion(){
 const lesson=lessonContent[currentLesson],question=shuffleQuestionOptions(lesson.questions[questionIndex],"answers");
 const questionArea=document.querySelector("#lesson-question"),feedback=document.querySelector("#lesson-feedback"),next=document.querySelector("#next-lesson-question"),finish=document.querySelector("#finish-lesson");
 document.querySelector("#lesson-quiz-count").textContent="Question "+(questionIndex+1)+" of "+lesson.questions.length;
 document.querySelector("#lesson-quiz-score").textContent=questionIndex+" / "+lesson.questions.length+" CORRECT";
 document.querySelectorAll("#lesson-quiz-track i").forEach((step,index)=>{step.classList.toggle("passed",index<questionIndex);step.classList.remove("wrong");});
 questionArea.innerHTML='<h3>'+question.prompt+'</h3><div class="answer-list">'+question.answers.map((answer,index)=>'<button type="button" class="answer-option" data-answer="'+index+'">'+String.fromCharCode(65+index)+'. '+answer+'</button>').join("")+'</div>';
 feedback.textContent="";next.classList.add("hidden");finish.disabled=true;
 questionArea.querySelectorAll("[data-answer]").forEach(button=>button.addEventListener("click",()=>checkLessonAnswer(Number(button.dataset.answer))));
}


function renderLessonLab(id){
 const area=document.querySelector("#lesson-lab");
 const demos={
 fundamentals:{eyebrow:"TRY IT / TRAINING VS TESTING",title:"Can the model handle a new example?",copy:"A model has seen the first two examples during training. Choose what the model should do with the third example.",rows:[["Red, round","Apple","Training example"],["Orange, round","Orange","Training example"],["Red, slightly oval","?","New test example"]],question:"Why keep the third example separate?",choices:["So we can test whether the model learned a useful pattern","So the model can memorize the answer","Because test examples are not useful"],correct:0,explain:"A separate test example helps us check how the model performs on information it did not train on."},
 tools:{eyebrow:"TRY IT / PROMPT BUILDER",title:"Turn a vague request into a useful prompt.",copy:"Choose the missing details and watch the prompt become more specific. This is a local example, not a live AI response.",task:"Explain renewable energy",audience:"a ninth-grade student",format:"in three short bullet points",audiences:["a ninth-grade student","an expert engineer","a toddler"],answers:["It makes the response more targeted and easier to use","It guarantees the facts will be correct","It makes the AI system train faster"],formats:["in three short bullet points","as a 1,000-word essay","as a poem"],question:"What did adding an audience and format change?",correct:0,explain:"Audience and format give the system more direction about the level and structure of the response."},
 ethics:{eyebrow:"TRY IT / RESPONSIBLE DECISION",title:"A quick privacy check.",copy:"A study assistant asks you to paste a classmate's full name, grades, and personal email so it can write a comparison. What is the responsible next step?",question:"What should you do?",choices:["Paste the information because the tool asked","Remove identifying details and only share information you have permission to use","Share the details publicly so others can check"],correct:1,explain:"Avoid sharing someone else's personal information without permission. Use anonymized details when possible."}
 };
 const demo=demos[id];
 shuffleQuestionOptions(demo,demo.answers?"answers":"choices");
 let body="";
 if(id==="fundamentals")body='<div class="demo-table">'+demo.rows.map((r,i)=>'<div class="demo-row"><span>'+r[0]+'</span><b>'+r[1]+'</b><small>'+r[2]+'</small></div>').join("")+'</div>';
 if(id==="tools")body='<div class="prompt-demo-fields"><label>Audience<select id="lesson-audience">'+demo.audiences.map(v=>'<option>'+v+'</option>').join("")+'</select></label><label>Output format<select id="lesson-format">'+demo.formats.map(v=>'<option>'+v+'</option>').join("")+'</select></label></div><div class="prompt-demo-preview" id="lesson-prompt-preview"></div>';
 body+='<h3>'+demo.question+'</h3><div class="answer-list">'+(demo.answers||demo.choices).map((v,i)=>'<button type="button" class="answer-option" data-demo-answer="'+i+'">'+v+'</button>').join("")+'</div><div id="demo-feedback"></div>';
 area.innerHTML='<div class="lesson-lab-heading"><span class="mini-label">'+demo.eyebrow+'</span><h2>'+demo.title+'</h2><p>'+demo.copy+'</p></div>'+body;
 if(id==="tools"){const update=()=>document.querySelector("#lesson-prompt-preview").textContent=demo.task+", for "+document.querySelector("#lesson-audience").value+", "+document.querySelector("#lesson-format").value+".";document.querySelector("#lesson-audience").onchange=update;document.querySelector("#lesson-format").onchange=update;update()}
 document.querySelectorAll("[data-demo-answer]").forEach(button=>button.onclick=()=>{document.querySelectorAll("[data-demo-answer]").forEach(b=>b.disabled=true);const correct=Number(button.dataset.demoAnswer)===demo.correct;button.classList.add(correct?"correct":"incorrect");document.querySelector("#demo-feedback").innerHTML='<p class="feedback">'+(correct?"Good thinking. ":"Try again next time. ")+demo.explain+'</p>'});
}

function checkLessonAnswer(choice){
 const question=lessonContent[currentLesson].questions[questionIndex],feedback=document.querySelector("#lesson-feedback"),next=document.querySelector("#next-lesson-question"),finish=document.querySelector("#finish-lesson");
 const options=document.querySelectorAll("#lesson-question [data-answer]");
 options.forEach((button,index)=>{if(index===question.correct)button.classList.add("correct");if(index===choice&&choice!==question.correct)button.classList.add("incorrect");if(choice===question.correct)button.disabled=true;});
 if(choice===question.correct){
  feedback.innerHTML='<p class="feedback">Correct. '+question.explain+'</p>';
  document.querySelector("#lesson-quiz-score").textContent=(questionIndex+1)+" / "+lessonContent[currentLesson].questions.length+" CORRECT";
  document.querySelectorAll("#lesson-quiz-track i")[questionIndex].classList.remove("wrong");
  document.querySelectorAll("#lesson-quiz-track i")[questionIndex].classList.add("passed");
  if(questionIndex===lessonContent[currentLesson].questions.length-1){finish.disabled=false;feedback.innerHTML+='<p class="feedback">Chapter check complete. You answered all three questions correctly.</p>';}
  else{next.classList.remove("hidden");next.onclick=()=>{questionIndex++;renderLessonQuestion()};}
 }else{
  document.querySelectorAll("#lesson-quiz-track i")[questionIndex].classList.add("wrong");
  const selected=options[choice];if(selected)selected.disabled=true;
  feedback.innerHTML='<p class="feedback">Not quite. '+question.explain+' Choose another answer, or reset the question if you want to try all options again.</p><button type="button" class="button button-outline" id="retry-lesson-question">Reset this question</button>';
  document.querySelector("#retry-lesson-question").onclick=renderLessonQuestion;
 }
}
function openForge(){
 const area=document.querySelector("#lab-workspace");area.classList.remove("hidden");
 area.innerHTML='<span class="mini-label">PROMPT FORGE / PROMPT TEST BENCH</span><h2>Put your prompt through its paces.</h2><p>Paste a prompt you wrote in Prompt Plaza or anywhere else. This local test bench checks whether the instructions are clear, specific, and usable. It does not send your text to an AI service.</p><div class="forge-test-grid"><div class="forge-fields"><label for="forge-input">Your prompt<textarea id="forge-input" rows="10" placeholder="Paste your complete prompt here..."></textarea></label><div class="forge-test-actions"><button type="button" class="button button-primary" id="run-forge-tests">Run prompt tests</button><button type="button" class="button button-outline" id="copy-forge-input">Copy prompt</button></div><p class="forge-small-note" id="forge-copy-status" aria-live="polite">Your prompt stays in this browser.</p></div><div class="forge-preview"><span class="mini-label">TEST RESULTS</span><div class="forge-test-score"><strong id="forge-score">—</strong><span>/ 100</span></div><div class="quality-meter"><span id="quality-fill"></span></div><b id="quality-label">Waiting for a test</b><p id="quality-feedback">Paste a prompt, then run the checks.</p><ul class="forge-checklist" id="forge-checklist"><li>○ Clear task</li><li>○ Useful context</li><li>○ Intended audience</li><li>○ Output format</li><li>○ Constraints</li><li>○ Success criteria</li></ul></div></div><div class="forge-test-cases"><span class="mini-label">WHAT THE TESTER LOOKS FOR</span><p>Can a reader identify the task? Does the prompt provide relevant background, name who the answer is for, request a useful structure, set boundaries, and explain what a good result should contain?</p></div>';
 const input=area.querySelector("#forge-input"),run=area.querySelector("#run-forge-tests"),copy=area.querySelector("#copy-forge-input");
 const runTests=()=>{
  const prompt=input.value.trim();
  const words=prompt.split(/\s+/).filter(Boolean);
  const has=(pattern)=>pattern.test(prompt);
  const tests=[
   ["Clear task",20,has(/\b(explain|create|compare|analy[sz]e|design|summari[sz]e|evaluate|list|build|write|identify|plan|describe|recommend|draft|solve|teach|develop|generate|make|prepare|investigate|classify|review)\b/i)],
   ["Useful context",15,words.length>=18&&has(/\b(for|because|background|context|situation|goal|purpose|currently|about|topic|project|scenario|students?|children|website|class|school|need|want)\b/i)],
   ["Intended audience",10,has(/\b(for|to|aimed at)\s+(young )?(children|kids|students?|teachers?|beginners?|experts?|readers?|parents?|grade|grades|first|second|third|fourth|elementary|middle|high school)|\b(first|1st)\s*(to|through|-)\s*(fourth|4th)\s*graders?\b|\b(audience|grade\s*[1-9]|ages?\s*\d+)\b/i)],
   ["Deliverables and content",20,has(/\b(include|with|featuring|provide|contain|section|module|lesson|diagram|picture|image|example|activity|quiz|question|practice|exercise|interactive|game|water cycle|pollution|stage|feature|tool|page)\w*\b/i)],
   ["Output structure",10,has(/\b(section|heading|organized|organised|module|lesson|page|tab|step|list|table|bullet|paragraph|layout|navigation|menu|mcq|multiple.choice|scenario.based)\b/i)],
   ["Constraints and usability",10,has(/\b(make sure|ensure|must|should|avoid|do not|don't|keep|limit|accessible|responsive|eye.friendly|easy to use|simple|colorful|colourful|clear|safe|age.appropriate|mobile|screen)\b/i)],
   ["Learning or success outcome",15,has(/\b(learn|understand|educate|teach|identify|recognize|recognise|practice|practise|assess|test|check|evaluate|knowledge|accuracy|feedback|answer key|correct|explain|prevent|protect)\w*\b/i)]
  ];
  const results=tests.map(([name,points,check])=>({name,points,ok:check}));
  const score=results.reduce((sum,item)=>sum+(item.ok?item.points:0),0);
  area.querySelector("#forge-score").textContent=score;
  area.querySelector("#quality-fill").style.width=score+"%";
  area.querySelector("#quality-label").textContent=score>=85?"Strong, actionable prompt":score>=70?"Good foundation · a few refinements may help":score>=45?"Partially specified":"Needs clearer instructions";
  const missing=results.filter(t=>!t.ok).map(t=>t.name.toLowerCase());
  area.querySelector("#quality-feedback").textContent=score>=85?"Your prompt gives a clear task and useful requirements. Review the checklist for any optional refinements.":missing.length?"To strengthen it, add: "+missing.join(", ")+". A prompt can be concise and still score well when its instructions are specific.":"Good coverage. Check that each requested feature is clear and achievable.";
  area.querySelector("#forge-checklist").innerHTML=results.map(t=>'<li class="'+(t.ok?"met":"")+'">'+(t.ok?"✓":"○")+" "+t.name+' <span>'+t.points+' pts</span></li>').join("");
 };
 run.type="button";
 run.addEventListener("click",()=>{
  try{
   if(!input.value.trim()){
    area.querySelector("#forge-score").textContent="0";
    area.querySelector("#quality-label").textContent="Prompt needed";
    area.querySelector("#quality-feedback").textContent="Paste a prompt into the box before running the tests.";
    return;
   }
   runTests();
  }catch(error){
   console.error("Prompt Forge test error:",error);
   area.querySelector("#forge-score").textContent="!";
   area.querySelector("#quality-label").textContent="Test could not finish";
   area.querySelector("#quality-feedback").textContent="The test encountered an error. Refresh the page and try again. If it continues, report this message to the site team.";
  }
 });
 input.addEventListener("input",()=>{area.querySelector("#quality-label").textContent="Prompt changed · run tests again";area.querySelector("#forge-score").textContent="—";area.querySelector("#quality-fill").style.width="0%";area.querySelector("#quality-feedback").textContent="Your prompt has changed. Run the tests again to see the updated score.";});
 copy.onclick=async()=>{if(!input.value.trim()){area.querySelector("#forge-copy-status").textContent="Paste a prompt first.";return}try{await navigator.clipboard.writeText(input.value);area.querySelector("#forge-copy-status").textContent="Prompt copied."}catch(e){area.querySelector("#forge-copy-status").textContent="Select the prompt text and copy it."}};
}
const menuButton=document.querySelector("#menu-toggle"),mainNav=document.querySelector("#main-nav");
function closeNavigation(){mainNav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Menu");menuButton.textContent="☰ Menu"}
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",closeNavigation));
document.querySelector("#start-assessment")?.addEventListener("click", startAssessment);
document.querySelector("#start-city-run")?.addEventListener("click", runCityGame);
menuButton.onclick=()=>{const opening=!mainNav.classList.contains("open");mainNav.classList.toggle("open",opening);menuButton.setAttribute("aria-expanded",String(opening));menuButton.setAttribute("aria-label",opening?"Close":"Menu");menuButton.textContent=opening?"× Close":"☰ Menu"};
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeNavigation()});
window.addEventListener("hashchange",navigate);document.querySelectorAll(".lesson-start").forEach(button=>button.addEventListener("click",()=>openLesson(button.dataset.lesson)));document.querySelector("#back-explore").onclick=()=>location.hash="explore";document.querySelector("#open-trainer").onclick=openTrainer;document.querySelector("#open-forge").onclick=()=>{location.hash="lab";setTimeout(openForge,80)};document.querySelector("#open-bias").onclick=openBias;document.querySelector("#open-neural").onclick=openNeural;document.querySelector("#open-model-tuner").onclick=openModelTuner;// District buttons are bound once after all mission handlers are defined.
let factIndex=-1;document.querySelector("#new-fact").addEventListener("click",()=>{const panel=document.querySelector(".discovery-panel");const copy=panel.querySelector("p");factIndex=(factIndex+1)%facts.length;copy.textContent=facts[factIndex];panel.querySelector(".live-tag").textContent="FIELD NOTE "+String(factIndex+2).padStart(3,"0");panel.querySelector("h2").textContent="A new pattern to think about.";panel.classList.add("fact-updated");});document.querySelector("#export-data").onclick=()=>{const blob=new Blob([JSON.stringify(progress,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="ai-academy-progress.json";link.click();URL.revokeObjectURL(url)};document.querySelector("#reset-data").onclick=()=>{if(confirm("Reset all AI Academy progress saved in this browser? This cannot be undone.")){progress=freshProgress();saveProgress();showToast("Progress reset.")}};navigate();

/* Interactive AI Lab experiments: classifier training and fairness investigation. */
function openTrainer(){
 const area=document.querySelector("#lab-workspace");area.classList.remove("hidden");
 area.innerHTML='<span class="mini-label">EXPERIMENT 01 / CLASSIFIER TRAINING</span><h2>Teach the model to recognize fruit.</h2><p>Build a labeled dataset, train a nearest-example classifier, and evaluate it on separate examples. This is a transparent learning simulation, not a commercial AI model.</p><div class="lab-metrics"><div><span>TRAINING EXAMPLES</span><b id="training-count">6</b></div><div><span>MODEL STATUS</span><b id="model-status">Not trained</b></div><div><span>TEST ACCURACY</span><b id="test-accuracy">—</b></div></div><div class="trainer-grid"><div><div class="workspace-subhead"><h3>Training dataset</h3><span class="mini-label">EDIT EXAMPLES</span></div><div id="training-examples" class="example-list"></div><button type="button" class="button button-outline" id="add-example">+ Add example</button><div class="dataset-note">These examples are used to train the model. The test set below stays separate.</div></div><div class="trainer-result"><span class="mini-label">MODEL METHOD</span><strong>Nearest examples</strong><p>The model compares a new fruit&#39;s color and shape with the training examples. The closest three examples vote on its label.</p><button type="button" class="button button-primary" id="train-classifier">Train model</button><div class="test-controls"><h3>Try a new fruit</h3><label for="fruit-color">Color</label><select id="fruit-color"><option value="red">Red</option><option value="orange">Orange</option><option value="green">Green</option></select><label for="fruit-shape">Shape</label><select id="fruit-shape"><option value="round">Round</option><option value="oval">Oval</option></select><button type="button" class="button button-outline" id="test-model">Predict fruit</button><p id="test-result" aria-live="polite"></p></div></div></div><div class="test-bench"><div class="workspace-subhead"><h3>Test on unseen examples</h3><button type="button" class="button button-outline" id="run-test-set">Run test set</button></div><p>Four held-out examples have known labels. The accuracy below is calculated from the model&#39;s actual predictions.</p><div id="test-set-results"><p class="muted">Train the model, then run the test set.</p></div></div>';
 let examples=[{color:"red",shape:"round",type:"apple"},{color:"green",shape:"round",type:"apple"},{color:"red",shape:"oval",type:"apple"},{color:"orange",shape:"round",type:"orange"},{color:"orange",shape:"oval",type:"orange"},{color:"orange",shape:"round",type:"orange"}];
 const testSet=[{color:"red",shape:"round",type:"apple"},{color:"green",shape:"oval",type:"apple"},{color:"orange",shape:"round",type:"orange"},{color:"orange",shape:"oval",type:"orange"}];let trained=false;
 const distance=(a,b)=>(a.color===b.color?0:1)+(a.shape===b.shape?0:.7);
 const predict=fruit=>{const nearest=[...examples].sort((a,b)=>distance(a,fruit)-distance(b,fruit)).slice(0,3);const votes={apple:0,orange:0};nearest.forEach((e,i)=>votes[e.type]+=1/(i+1));return votes.apple===votes.orange?nearest[0].type:(votes.apple>votes.orange?"apple":"orange")};
 const markChanged=()=>{trained=false;document.querySelector("#model-status").textContent="Needs training";document.querySelector("#test-accuracy").textContent="—";document.querySelector("#test-set-results").innerHTML='<p class="muted">Dataset changed. Train the model again before testing.</p>'};
 const draw=()=>{document.querySelector("#training-count").textContent=examples.length;document.querySelector("#training-examples").innerHTML=examples.map((e,i)=>'<div class="example-row"><span>Example '+(i+1)+'</span><select data-row="'+i+'" data-field="color" aria-label="Example '+(i+1)+' color"><option value="red" '+(e.color==="red"?"selected":"")+'>Red</option><option value="green" '+(e.color==="green"?"selected":"")+'>Green</option><option value="orange" '+(e.color==="orange"?"selected":"")+'>Orange</option></select><select data-row="'+i+'" data-field="shape" aria-label="Example '+(i+1)+' shape"><option value="round" '+(e.shape==="round"?"selected":"")+'>Round</option><option value="oval" '+(e.shape==="oval"?"selected":"")+'>Oval</option></select><select data-row="'+i+'" data-field="type" aria-label="Example '+(i+1)+' label"><option value="apple" '+(e.type==="apple"?"selected":"")+'>Apple</option><option value="orange" '+(e.type==="orange"?"selected":"")+'>Orange</option></select><button type="button" data-remove="'+i+'" aria-label="Remove example '+(i+1)+'">×</button></div>').join("");document.querySelectorAll("[data-row]").forEach(s=>s.onchange=()=>{examples[Number(s.dataset.row)][s.dataset.field]=s.value;markChanged()});document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{if(examples.length<=2){showToast("Keep at least two training examples.");return}examples.splice(Number(b.dataset.remove),1);markChanged();draw()})};

 draw();
 document.querySelector("#add-example").onclick=()=>{examples.push({color:"green",shape:"round",type:"apple"});markChanged();draw()};
 document.querySelector("#train-classifier").onclick=()=>{if(examples.length<2){showToast("Add at least two examples first.");return}trained=true;document.querySelector("#model-status").textContent="Trained";document.querySelector("#test-accuracy").textContent="Not tested";document.querySelector("#test-set-results").innerHTML='<p class="muted">Trained on '+examples.length+' examples. Run the held-out test set to measure performance.</p>';showToast("Model trained on "+examples.length+" examples.")};
 document.querySelector("#test-model").onclick=()=>{if(!trained){showToast("Train the model before testing.");return}const fruit={color:document.querySelector("#fruit-color").value,shape:document.querySelector("#fruit-shape").value};document.querySelector("#test-result").textContent="Prediction: "+predict(fruit).toUpperCase()+". Color and shape were compared with the training examples."};
 document.querySelector("#run-test-set").onclick=()=>{if(!trained){showToast("Train the model before testing.");return}let correct=0;const rows=testSet.map((fruit,i)=>{const guess=predict(fruit),right=guess===fruit.type;if(right)correct++;return '<div class="test-result-row"><span>Test '+(i+1)+' · '+fruit.color+' / '+fruit.shape+'</span><b>'+guess.toUpperCase()+'</b><em class="'+(right?"right":"wrong")+'">'+(right?"Correct":"Expected "+fruit.type)+'</em></div>'});const score=Math.round(correct/testSet.length*100);document.querySelector("#test-accuracy").textContent=score+"%";document.querySelector("#test-set-results").innerHTML=rows.join("")+'<div class="accuracy-summary"><strong>'+correct+' / '+testSet.length+' correct</strong><span>Held-out test accuracy: '+score+'%</span></div><p class="dataset-note">This score is calculated from four fixed examples in this small simulation. It does not represent real-world model performance.</p>';if(!progress.completed.trainer)award("trainer","First classifier training",30)};
 area.scrollIntoView({behavior:"smooth"});
}
function openBias(){
 const area=document.querySelector("#lab-workspace");area.classList.remove("hidden");
 const cases=[
 {title:"Case 01 · The hiring filter",system:"A fictional company uses an AI tool to sort applications. It was trained on ten years of hiring decisions. Most people hired during those years came from a small group of schools.",evidence:[["Historical records","Past hiring data heavily favors a limited set of schools."],["New applicants","Qualified applicants from other schools are frequently ranked lower."]],question:"What is the strongest concern?",choices:["The system may repeat patterns in biased historical data.","The system is guaranteed to select the most qualified person.","The system needs a faster computer."],correct:0,action:"Audit outcomes across schools, check whether job-related skills are represented, and keep people responsible for final decisions.",why:"Past hiring decisions can contain historical bias. Training on those decisions may reproduce the same pattern."},
 {title:"Case 02 · The recognition gap",system:"A fictional image-recognition tool was trained mostly on bright, centered pictures from one camera. In dim rooms and at unusual angles, it makes more mistakes.",evidence:[["Training collection","Nearly all examples are bright, centered, and taken with the same camera."],["Test observations","Accuracy drops in dim rooms and with different camera angles."]],question:"What should investigators recommend?",choices:["Deploy immediately because it worked in the bright room.","Collect more varied examples and test across conditions.","Hide the low scores from users."],correct:1,action:"Gather permission-based examples across lighting and camera conditions, then evaluate each condition before deployment.",why:"The training data does not cover conditions where the tool struggles. Broader testing can reveal gaps before people rely on it."},
 {title:"Case 03 · The recommendation loop",system:"A fictional video recommendation system keeps showing a student nearly identical content. It has learned from past clicks, but the student rarely sees new topics.",evidence:[["Recommendation history","Most suggestions repeat the same narrow set of subjects."],["User experience","The student wants to discover different topics, but the feed rarely changes."]],question:"Which change best addresses the concern?",choices:["Show only the most-clicked topic forever.","Remove all user choice from the system.","Give users controls to explore and evaluate recommendation diversity."],correct:2,action:"Add meaningful user controls, measure diversity as well as engagement, and let users adjust recommendations.",why:"Optimizing only for past clicks can create a repetitive feedback loop. Responsible design considers user control and a broader set of outcomes."}
 ];let caseIndex=0,solved=0,caseResults=[];
 const render=()=>{const item=shuffleQuestionOptions(cases[caseIndex]);area.innerHTML='<div class="bias-case-top"><span class="mini-label">EXPERIMENT 04 / BIAS DETECTIVE</span><span class="case-count">CASE '+(caseIndex+1)+' OF '+cases.length+'</span></div><div class="case-progress">'+cases.map((x,i)=>'<span class="'+(caseResults[i]===true?"passed":caseResults[i]===false?"wrong":i===caseIndex?"current":"")+'"></span>').join("")+'</div><h2>'+item.title+'</h2><p>'+item.system+'</p><div class="case-evidence">'+item.evidence.map((e,i)=>'<div><span class="mini-label">EVIDENCE '+String.fromCharCode(65+i)+'</span><h3>'+e[0]+'</h3><p>'+e[1]+'</p></div>').join("")+'</div><h3>'+item.question+'</h3><div class="answer-list">'+item.choices.map((v,i)=>'<button type="button" class="answer-option" data-case="'+i+'">'+String.fromCharCode(65+i)+'. '+v+'</button>').join("")+'</div><div id="bias-feedback"></div><button type="button" class="button button-primary" id="bias-next" disabled>'+(caseIndex===cases.length-1?"Finish investigation":"Next case →")+'</button>';
 document.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-case]").forEach(x=>x.disabled=true);const right=Number(b.dataset.case)===item.correct;caseResults[caseIndex]=right;if(right)solved++;b.classList.add(right?"correct":"incorrect");document.querySelector("#bias-feedback").innerHTML='<p class="feedback">'+(right?"Evidence correctly identified. ":"Not quite. ")+item.why+'<br><br><b>Responsible response:</b> '+item.action+'</p>';document.querySelector("#bias-next").disabled=false});
 document.querySelector("#bias-next").onclick=()=>{if(caseIndex<cases.length-1){caseIndex++;render()}else{area.innerHTML='<span class="mini-label">INVESTIGATION COMPLETE</span><h2>Evidence matters.</h2><p>You identified '+solved+' of '+cases.length+' main concerns. A strong investigation connects evidence to practical safeguards.</p><div class="accuracy-summary"><strong>'+solved+' / '+cases.length+' cases identified</strong><span>Review the evidence and responsible actions to strengthen your reasoning.</span></div><button type="button" class="button button-primary" id="bias-finish">Complete investigation · 30 XP</button>';const finishButton=area.querySelector("#bias-finish");finishButton.addEventListener("click",()=>{const earned=award("bias","Bias Detective investigation",30);finishButton.disabled=true;finishButton.textContent=earned?"Investigation completed ✓":"Already completed ✓";const status=document.createElement("p");status.className="feedback";status.setAttribute("role","status");status.textContent=earned?"Investigation saved. You earned 30 XP.":"This investigation was already completed, so its XP was already awarded.";finishButton.insertAdjacentElement("afterend",status);});}};
 };render();area.scrollIntoView({behavior:"smooth"});
}

/* Phase 4 and 5: AI City progression, assessment, City Run, and missions. */
const assessmentQuestions=[
["What is the main purpose of machine-learning training?",["To learn patterns from examples","To compare final results across different groups","To decide which outputs should be shown to users"],0,"Training helps a model identify patterns that can support predictions on new information."],
["Why should test examples be kept separate from training examples?",["To let the model adjust its settings while learning","To check performance on information the model did not train on","To choose which examples should be added to the training set"],1,"Separate test data gives a more honest check of how a model may perform on unseen examples."],
["Which is an example of generative AI?",["A tool generating a new image from a text description","A photo app sorting pictures into folders","A sensor reporting the current room temperature"],0,"Generative AI can create new content such as text, images, or audio."],
["Which prompt is most specific?",["Explain wind energy for a class project","Give me a few facts about renewable energy","Explain wind energy in four simple bullet points for a middle-school class"],2,"A clear prompt describes the task, audience, and useful output format."],
["What should you do when an AI answer includes an important factual claim?",["Check whether the claim appears in more than one AI response","Verify it using trustworthy sources","Use it if the explanation includes links"],1,"AI-generated content can be inaccurate, so important claims need checking."],
["What is a useful way to improve a prompt?",["Add relevant context and constraints","Repeat the task using more emphatic wording","Remove details that explain the intended audience"],0,"Relevant context and constraints help communicate what a useful response should contain."],
["What can happen when training data leaves out important groups?",["The model may perform less reliably for underrepresented groups","The model may become less consistent on all examples equally","The model may need fewer checks before deployment"],0,"Unrepresentative data can contribute to uneven performance and unfair outcomes."],
["What is a responsible way to use personal information with an AI tool?",["Share identifying details when they make the prompt more specific","Avoid sharing sensitive details unless there is a clear, permitted reason","Use private records if the tool does not ask for a person's name"],1,"Protect privacy and only share information when you have permission and understand how it will be handled."],
["Who should remain accountable for important decisions involving AI?",["The organization that purchased the tool alone","The algorithm, because it produced the recommendation","People and organizations responsible for using the system"],2,"AI can support decisions, but people and organizations remain responsible for their use and consequences."],
["What is the difference between training data and test data?",["Training data helps a model learn; test data checks it on unseen examples","Training data is used only to measure final accuracy","Test data is used to adjust the model during training"],0,"Training examples help a model find patterns; separate test examples check how well those patterns work on new information."],
["A photo model works in daylight but poorly at night. What is a likely issue?",["The model's output labels may be too detailed","Training examples may not represent low-light conditions","The model may need a longer prompt before each photo"],1,"A model may struggle when real-world inputs differ from its training examples."],
["What does a model's confidence score tell you?",["How often the model has been correct in every situation","Whether a person has independently checked the answer","How strongly it favors an output, not whether it is guaranteed true"],2,"A confidence score is not proof. High confidence can still accompany an incorrect prediction."],
["What should you do with an AI-generated citation?",["Open the source and confirm it supports the claim","Use the citation if its title looks relevant","Check only that the web address opens"],0,"AI tools can invent or misstate sources. Check that the source exists and supports the statement."],
["Why examine AI performance across different groups?",["To make every group receive identical predictions","To find uneven errors or outcomes that could create unfairness","To reduce the amount of data needed for testing"],1,"Overall accuracy can hide performance gaps that harm some groups."],
["What is the best response when an AI tool makes a mistake?",["Assume the mistake is unusual if most answers seem correct","Remove the answer from view without checking its cause","Check the evidence, correct the output, and report recurring issues"],2,"Review and correct AI outputs. Reporting recurring issues can improve safe use."]
];
function startAssessment(){
 const area=document.querySelector("#assessment-workspace");
 const cityArea=document.querySelector("#city-run-workspace");
 if(cityArea){cityArea.classList.add("hidden");cityArea.innerHTML="";}
 const cityButton=document.querySelector("#start-city-run");
 if(cityButton){cityButton.disabled=false;cityButton.textContent="Enter City Run ↗";}
 area.classList.remove("hidden");area.scrollIntoView({behavior:"smooth",block:"start"});let index=0,score=0,answers=[];
 const answerOrders=assessmentQuestions.map(q=>{const options=q[1].map((answer,originalIndex)=>({answer,originalIndex}));for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}return options;});
 const render=()=>{const q=assessmentQuestions[index],options=answerOrders[index];area.innerHTML='<div class="assessment-top"><span class="mini-label">ACADEMY ASSESSMENT / QUESTION '+(index+1)+' OF 15</span><span class="case-count">'+score+' CORRECT</span></div><div class="case-progress">'+assessmentQuestions.map((x,i)=>'<span class="'+(answers[i]===true?"passed":answers[i]===false?"wrong":i===index?"current":"")+'"></span>').join("")+'</div><h2>'+q[0]+'</h2><div class="answer-list">'+options.map((option,i)=>'<button type="button" class="answer-option" data-assessment="'+i+'">'+String.fromCharCode(65+i)+'. '+option.answer+'</button>').join("")+'</div><div id="assessment-feedback" aria-live="polite"></div><button type="button" class="button button-primary" id="assessment-next" disabled>'+(index===14?"See results":"Next question →")+'</button>';
 area.querySelectorAll("[data-assessment]").forEach(b=>b.onclick=()=>{area.querySelectorAll("[data-assessment]").forEach(x=>x.disabled=true);const correct=options[Number(b.dataset.assessment)].originalIndex===q[2];if(correct)score++;answers.push(correct);const progressSegment=area.querySelectorAll(".case-progress span")[index];progressSegment.classList.remove("current","passed","wrong");progressSegment.classList.add(correct?"passed":"wrong");progressSegment.style.setProperty("background-color",correct?"#43c9a5":"#e46e82","important");b.classList.add(correct?"correct":"incorrect");area.querySelector("#assessment-feedback").innerHTML='<p class="feedback">'+(correct?"Correct. ":"Review: ")+q[3]+'</p>';area.querySelector("#assessment-next").disabled=false});
 area.querySelector("#assessment-next").onclick=()=>{if(index<14){index++;render()}else finish()};};
 const finish=()=>{const perfect=score===15;area.innerHTML='<span class="mini-label">ASSESSMENT COMPLETE</span><h2>'+score+' / 15 correct</h2><p>'+(perfect?"Perfect score. Excellent work.":"Good effort. Review the explanations and try again to strengthen your understanding.")+'</p><div class="accuracy-summary"><strong>'+Math.round(score/15*100)+'% score</strong><span>'+answers.filter(Boolean).length+' correct answers out of fifteen</span></div><button type="button" class="button button-primary" id="assessment-retry">Try again</button>';if(perfect&&!progress.completed["assessment-perfect"])award("assessment-perfect","Perfect Academy Assessment",50);if(!progress.completed["assessment-attempted"])award("assessment-attempted","Academy assessment completed",0);document.querySelector("#assessment-retry").onclick=startAssessment};
 render();area.scrollIntoView({behavior:"smooth"});
}
const missionDefinitions=[
{id:"first-steps",title:"First Steps",description:"Complete the How AI Learns chapter.",target:"fundamentals",reward:20},
{id:"better-questions",title:"Better Questions",description:"Build a complete prompt in Prompt Plaza.",target:"city-prompt",reward:20},
{id:"train-model",title:"Train the Model",description:"Run your first classifier training experiment.",target:"trainer",reward:30},
{id:"fairness-investigator",title:"Fairness Investigator",description:"Complete the Bias Detective investigation.",target:"bias",reward:30},
{id:"city-explorer",title:"City Explorer",description:"Clear Data District, Prompt Plaza, and Ethics Avenue.",target:"city-first-three",reward:40},
{id:"academy-graduate",title:"Academy Graduate",description:"Complete the final Academy Central challenge.",target:"city-central",reward:50}
];
function missionDone(target){if(target==="city-first-three")return["city-data","city-prompt","city-ethics"].every(id=>progress.completed[id]);return!!progress.completed[target]}
function renderMissions(){const area=document.querySelector("#mission-list");if(!area)return;area.innerHTML=missionDefinitions.map(m=>{const done=missionDone(m.target),claimed=!!progress.missions[m.id];return '<article class="mission-row '+(claimed?"claimed":"")+'"><div class="mission-mark">'+(claimed?"✓":"✦")+'</div><div><b>'+m.title+'</b><p>'+m.description+'</p><small>'+(claimed?"REWARD CLAIMED":done?"READY TO CLAIM":"IN PROGRESS")+'</small></div><button type="button" class="button '+(done&&!claimed?"button-primary":"button-outline")+'" data-mission="'+m.id+'" '+(!done||claimed?"disabled":"")+'>'+(claimed?"Claimed · "+m.reward+" XP":done?"Claim "+m.reward+" XP":"Locked")+'</button></article>'}).join("");document.querySelectorAll("[data-mission]").forEach(button=>button.onclick=()=>{const m=missionDefinitions.find(x=>x.id===button.dataset.mission);if(!m||!missionDone(m.target)||progress.missions[m.id])return;progress.missions[m.id]=true;award("mission-"+m.id,"Mission: "+m.title,m.reward);renderMissions()})}
function runCityGame(){
 const area=document.querySelector("#city-run-workspace"),launch=document.querySelector("#start-city-run");if(!area)return;
 const assessmentArea=document.querySelector("#assessment-workspace");
 if(assessmentArea){assessmentArea.classList.add("hidden");assessmentArea.innerHTML="";}
 const assessmentButton=document.querySelector("#start-assessment");
 if(assessmentButton){assessmentButton.disabled=false;assessmentButton.textContent="Start assessment ↗";}
 area.classList.remove("hidden");area.scrollIntoView({behavior:"smooth",block:"start"});if(launch){launch.textContent="City Run ready ✓";launch.disabled=true;}
 const questions=[
{q:"What does a machine-learning model learn?",a:["Patterns that help it make predictions","A fixed list of answers for every possible input","Rules that guarantee the same result in every situation"],correct:0,why:"Models learn patterns from examples, but their predictions can still be wrong."},
{q:"Why test a model with examples it has not seen?",a:["To add more examples to its training history","To check whether learned patterns work on new data","To measure how quickly it memorizes its training set"],correct:1,why:"Unseen data helps reveal whether a model can generalize beyond its training examples."},
{q:"An AI gives confident health advice. What should you do?",a:["Compare it with reliable health information and ask a qualified professional","Use it if the explanation includes medical terminology","Try the same question again and trust the most common answer"],correct:0,why:"Confident output can still be wrong. Verify important health claims with reliable sources and a qualified person."},
{q:"Which task uses generative AI?",a:["Sorting photos into folders using existing labels","Measuring room temperature with a sensor","Creating a new image from a written description"],correct:2,why:"Generative AI creates new content such as text, images, audio, or code."},
{q:"What is a prompt?",a:["A setting that controls how quickly a model responds","An instruction that tells an AI tool what task to attempt","A reference document used to check the model's answer"],correct:1,why:"A prompt gives the AI a task and may include context, constraints, and output preferences."},
{q:"Which is the strongest school research prompt?",a:["Compare solar and wind energy for a Grade 9 science class in a table, using reliable sources","Describe renewable energy and include several facts that might be useful","Write a short report about solar and wind power for a school assignment"],correct:0,why:"A strong prompt states the task, audience, useful format, and source expectations."},
{q:"What can unrepresentative training data cause?",a:["The model to become more accurate as the dataset grows","The model to perform unevenly in situations missing from its examples","The model to stop needing evaluation after training"],correct:1,why:"Missing or unbalanced examples can lead to uneven performance across people and situations."},
{q:"What should you keep out of unapproved AI tools?",a:["A public article title and its publication date","A made-up example with fictional details","Passwords and private student records"],correct:2,why:"Protect sensitive information unless sharing is clearly permitted and the tool is approved."},
{q:"What is an AI hallucination?",a:["A response that sounds plausible but contains false or unsupported information","A system message explaining that a request cannot be completed","A prediction that changes when the user provides different context"],correct:0,why:"Hallucinations may sound convincing but be inaccurate or fabricated."},
{q:"Why use validation data?",a:["To provide extra examples for the model's final training run","To compare model choices before evaluating the final model","To measure performance only after a model is released"],correct:1,why:"Validation data helps compare approaches before final evaluation on a separate test set."},
{q:"A model makes more errors for one group. What should the team do?",a:["Compare results across groups, investigate causes, and test improvements","Use the overall accuracy score to decide whether the gap matters","Remove the group with fewer examples from the evaluation"],correct:0,why:"Average scores can hide unequal outcomes. Investigate the gap and test improvements."},
{q:"How should AI support an important assignment?",a:["Use its draft as the final submission if it meets the word count","Use it for support, verify claims, follow class rules, and develop your own understanding","Ask it to rewrite sources so the work sounds original"],correct:1,why:"Students remain responsible for accuracy, honesty, and understanding."}
 ];;
 let step=0,lane=1,lives=3,score=0,seconds=150,started=false,finished=false,timer=null,locked=false;
 area.innerHTML=`
 <section class="cityrun-game" aria-label="AI City Run game">
  <header class="cityrun-head"><div><span class="mini-label">AI CITY / CENTRAL TRANSIT</span><h2>Twelve checkpoints. Three gates. One route to the core.</h2><p>Read the question, move your runner to the gate with the correct answer, and pass through it.</p></div><div class="cityrun-record">PERSONAL BEST <b>${progress.bestCityRun||0}</b></div></header>
  <section class="cityrun-question" aria-live="polite"><div class="cityrun-question-meta"><span id="cr-kicker">CHECKPOINT 01 / 12</span><span id="cr-progress">● ○ ○</span></div><h3 id="cr-question">Get ready to enter AI City.</h3><p id="cr-subtitle">Choose the correct answer gate below.</p></section>
  <div class="cityrun-hud"><span>ENERGY <b id="cr-lives">♥ ♥ ♥</b></span><span>GATES <b id="cr-gates">0 / 12</b></span><span>SCORE <b id="cr-score">0</b></span><span>TIME <b id="cr-time">150s</b></span></div>
  <section class="cityrun-track"><div class="cityrun-skyline" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><b>AI CITY</b></div>
   <div class="cityrun-gates" id="cr-gates-list"></div><div class="cityrun-runner-lane"><div class="cityrun-runner" id="cr-runner" aria-label="Your character"><span class="runner-shadow"></span><span class="runner-head"><i></i><i></i></span><span class="runner-body"></span><span class="runner-arm left"></span><span class="runner-arm right"></span><span class="runner-leg left"></span><span class="runner-leg right"></span></div></div>
   <div class="cityrun-track-label">MOVE YOUR CHARACTER TO THE ANSWER</div>
   <div class="cityrun-start-overlay visible" id="cr-overlay"><div class="cityrun-start-card"><span class="mini-label">READY, EXPLORER?</span><h3>Find the right gate.</h3><p>Use ← → or A / D to move. Press SPACE or ENTER to enter the selected gate. On a phone, use the arrow controls.</p><button type="button" class="button button-primary" id="cr-start">Start the run ↗</button></div></div>
  </section>
  <div class="cityrun-controls"><button type="button" id="cr-left" aria-label="Move left">←</button><button type="button" id="cr-enter">ENTER THIS GATE ↗</button><button type="button" id="cr-right" aria-label="Move right">→</button></div>
  <p class="cityrun-feedback" id="cr-feedback" aria-live="polite">Your runner is waiting at the starting line.</p>
 </section>`;
 const $=id=>area.querySelector("#"+id),runner=$("cr-runner"),gateList=$("cr-gates-list"),overlay=$("cr-overlay"),feedback=$("cr-feedback");
 function paint(){
  $("cr-lives").textContent="♥ ".repeat(Math.max(0,lives)).trim()||"—";$("cr-gates").textContent=step+" / 12";$("cr-score").textContent=score;$("cr-time").textContent=Math.ceil(seconds)+"s";
  $("cr-kicker").textContent="CHECKPOINT 0"+Math.min(step+1,12)+" / 12";$("cr-progress").textContent=Array.from({length:12},(_,i)=>i).map(i=>i<step?"●":i===step?"◉":"○").join(" ");
  runner.style.left=["16.66%","50%","83.33%"][lane];gateList.querySelectorAll(".cityrun-gate").forEach((g,i)=>g.classList.toggle("selected",i===lane));
 }
 function showQuestion(){const q=shuffleQuestionOptions(questions[step],"a");$("cr-question").textContent=q.q;$("cr-subtitle").textContent="Move to the gate that contains the best answer.";gateList.innerHTML=q.a.map((a,i)=>'<article class="cityrun-gate '+(i===lane?"selected":"")+'"><span class="gate-number">GATE 0'+(i+1)+'</span><b>'+String.fromCharCode(65+i)+'</b><p>'+a+'</p><small>'+(i===lane?"YOUR POSITION":"MOVE HERE")+'</small></article>').join("");paint();}
 function finish(won){finished=true;started=false;clearInterval(timer);overlay.classList.add("visible");overlay.innerHTML='<div class="cityrun-start-card"><span class="mini-label">'+(won?"MISSION COMPLETE":"RUN ENDED")+'</span><h3>'+(won?"You reached the AI Core!":"The route needs another try.")+'</h3><p>'+(won?"All twelve gates cleared. You earned "+score+" points.":"You cleared "+step+" of 12 gates. Review the feedback and run it again.")+'</p><button type="button" class="button button-primary" id="cr-retry">Run again ↻</button></div>';$("cr-retry").onclick=reset;if(won){progress.bestCityRun=Math.max(progress.bestCityRun||0,score);saveProgress();award("city-run","AI City Run completed",50);}feedback.textContent=won?"All twelve answers were correct. Excellent work!":"You ran out of time or energy. Try another route.";}
 function move(dir){if(!started||finished||locked)return;lane=Math.max(0,Math.min(2,lane+dir));paint();}
 function enter(){if(!started||finished||locked)return;const q=questions[step];if(lane===q.correct){locked=true;score+=100;feedback.textContent="✓ Correct gate! "+q.why;runner.classList.add("celebrate");gateList.children[lane].classList.add("correct");gateList.children[lane].insertAdjacentHTML("beforeend",'<span class="gate-stamp">✓</span>');area.querySelector(".cityrun-track").classList.add("checkpoint-cleared");setTimeout(()=>{runner.classList.remove("celebrate");area.querySelector(".cityrun-track").classList.remove("checkpoint-cleared");step++;if(step===questions.length){finish(true);return;}lane=1;locked=false;showQuestion();feedback.textContent="Checkpoint cleared. New question ahead—choose your next gate.";},850);}else{lives--;feedback.textContent="Not that gate. "+q.why+" Move to another answer and try again.";const g=gateList.children[lane];g.classList.add("wrong");setTimeout(()=>g.classList.remove("wrong"),450);if(lives<=0){paint();finish(false);return;}}paint();}
 function start(){if(started)return;started=true;finished=false;overlay.classList.remove("visible");step=0;lane=1;lives=3;score=0;seconds=150;locked=false;showQuestion();feedback.textContent="Go! Move your character to the answer you believe is correct.";timer=setInterval(()=>{seconds--;paint();if(seconds<=0)finish(false);},1000);}
 function reset(){clearInterval(timer);started=false;finished=false;step=0;lane=1;lives=3;score=0;seconds=150;locked=false;overlay.classList.add("visible");overlay.innerHTML='<div class="cityrun-start-card"><span class="mini-label">READY, EXPLORER?</span><h3>Find the right gate.</h3><p>Use ← → or A / D to move. Press SPACE or ENTER to enter the selected gate. On a phone, use the arrow controls.</p><button type="button" class="button button-primary" id="cr-start">Start the run ↗</button></div>';$("cr-start").onclick=start;showQuestion();feedback.textContent="Your runner is waiting at the starting line.";}
 const keydown=e=>{if(!area.isConnected)return;if(["ArrowLeft","ArrowRight","a","A","d","D"," ","Enter"].includes(e.key)){e.preventDefault();if(e.key==="ArrowLeft"||e.key==="a"||e.key==="A")move(-1);else if(e.key==="ArrowRight"||e.key==="d"||e.key==="D")move(1);else enter();}};
 document.addEventListener("keydown",keydown);window.addEventListener("hashchange",()=>document.removeEventListener("keydown",keydown),{once:true});
 $("cr-left").onclick=()=>move(-1);$("cr-right").onclick=()=>move(1);$("cr-enter").onclick=enter;$("cr-start").onclick=start;showQuestion();area.scrollIntoView({behavior:"smooth",block:"start"});
}
function normalizeProgress(data){
  const clean=freshProgress();
  if(!data||typeof data!=="object"||Array.isArray(data))return clean;
  const safeRecord=(value,limit)=>value&&typeof value==="object"&&!Array.isArray(value)
    ?Object.fromEntries(Object.entries(value).filter(([key,enabled])=>typeof key==="string"&&key.length<=80&&enabled===true).slice(0,limit))
    :{};
  clean.xp=Number.isFinite(data.xp)&&data.xp>=0?Math.min(100000000,Math.floor(data.xp)):0;
  clean.completed=safeRecord(data.completed,500);
  clean.badges=Array.isArray(data.badges)?data.badges.filter(x=>typeof x==="string"&&x.length<=80).slice(0,100):[];
  clean.history=Array.isArray(data.history)?data.history
    .filter(item=>item&&typeof item.label==="string")
    .slice(0,20)
    .map(item=>({label:item.label.slice(0,120),xp:Number.isFinite(item.xp)&&item.xp>=0?Math.min(100000000,Math.floor(item.xp)):0,date:typeof item.date==="string"?item.date.slice(0,40):""}))
    :[];
  clean.bestClassifier=Number.isFinite(data.bestClassifier)?Math.min(100000000,Math.max(0,data.bestClassifier)):0;
  clean.bestCityRun=Number.isFinite(data.bestCityRun)?Math.min(100000000,Math.max(0,data.bestCityRun)):0;
  clean.missions=safeRecord(data.missions,100);
  const validThemes=["default","forest","sunset","ice","violet"];
  clean.ownedThemes=Array.isArray(data.ownedThemes)?[...new Set(data.ownedThemes.filter(x=>validThemes.includes(x)))]:["default"];
  if(!clean.ownedThemes.includes("default"))clean.ownedThemes.unshift("default");
  clean.activeTheme=validThemes.includes(data.activeTheme)&&clean.ownedThemes.includes(data.activeTheme)?data.activeTheme:"default";
  clean.schemaVersion=progressSchemaVersion;
  return clean;
}
progress=normalizeProgress(progress);
function refreshAchievements(){
  const unlocked=new Set(progress.badges);
  achievementCatalog.forEach(([name,, ,key])=>{
    let earned=!!progress.completed[key];
    if(key==="city-explorer")earned=["city-data","city-prompt","city-ethics"].every(id=>!!progress.completed[id]);
    if(key==="city-tower")earned=!!progress.completed["city-tower"];
    if(key==="city-central")earned=!!progress.completed["city-central"];
    if(key==="city-run")earned=!!progress.completed["city-run"];
    if(earned)unlocked.add(name);
  });
  progress.badges=[...unlocked];
}
function saveProgress(){
  progress=normalizeProgress(progress);
  refreshAchievements();
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(progress))}
  catch(error){showToast("Storage is unavailable. Export a backup before leaving.");}
  renderProgress();
}
award=function(id,label,xp){
  if(progress.completed[id])return false;
  progress.completed[id]=true;
  progress.xp+=Math.max(0,Number(xp)||0);
  progress.history.unshift({label:String(label),xp:Math.max(0,Number(xp)||0),date:new Date().toLocaleDateString()});
  progress.history=progress.history.slice(0,20);
  saveProgress();
  showToast((xp?("+"+xp+" XP · "):"")+label+" complete");
  if(typeof cityUnlocks==="function")cityUnlocks();
  if(typeof renderMissions==="function")renderMissions();
  return true;
};
function renderProgress(){
  const level=levelInfo(),done=Object.keys(progress.completed).filter(key=>progress.completed[key]).length;
  const set=(selector,value)=>{const node=document.querySelector(selector);if(node)node.textContent=value};
  set("#nav-level","LEVEL "+String(level.number).padStart(2,"0"));const navXp=document.querySelector("#nav-xp");if(navXp)navXp.innerHTML='<span aria-hidden="true">✦</span> '+progress.xp+' XP';
  set("#home-level","LEVEL "+String(level.number).padStart(2,"0"));const homeXp=document.querySelector("#home-xp");if(homeXp)homeXp.innerHTML=progress.xp+' <small>XP</small>';
  set("#next-level",level.number===8?"Highest level reached":(level.target-progress.xp)+" XP to "+level.next);
  const bar=document.querySelector("#xp-bar");if(bar)bar.style.width=(level.number===8?100:Math.min(100,(progress.xp-level.base)/(level.target-level.base)*100))+"%";
  set("#progress-count",done+" activities completed");set("#xp-next",progress.xp+" / "+level.target+" XP");
  set("#journey-xp",progress.xp+" XP");set("#journey-level",String(level.number).padStart(2,"0")+" · "+level.name);
  set("#journey-next",level.number===8?"Top level achieved":(level.target-progress.xp)+" XP to "+level.next);set("#journey-done",done);
  renderThemeStore();
  ["fundamentals","tools","ethics"].forEach(id=>{const node=document.querySelector("#status-"+id);if(node){node.textContent=progress.completed[id]?"COMPLETED":"NOT STARTED";node.classList.toggle("done",!!progress.completed[id])}});
  const badgesArea=document.querySelector("#badge-list");
  if(badgesArea)badgesArea.innerHTML=achievementCatalog.map(([name,desc,mark,key])=>{const earned=progress.badges.includes(name)||!!progress.completed[key];return '<div class="badge-item '+(earned?"earned":"locked")+'"><span class="badge-mark">'+mark+'</span><span><b>'+name+'</b><small>'+desc+'</small></span></div>'}).join("");
  const historyArea=document.querySelector("#activity-list");
  if(historyArea)historyArea.innerHTML=progress.history.length?progress.history.map(item=>'<div class="activity-entry"><i>✦</i><span><b>'+escapeHtml(item.label)+'</b><small>'+escapeHtml(item.date||"")+' · +'+(Number(item.xp)||0)+' XP</small></span></div>').join(""):'<p class="muted">Your first completed activity will appear here.</p>';
  const best=document.querySelector("#run-best");if(best)best.textContent=progress.bestCityRun||0;
}

const themeCatalog=[
 {id:"default",name:"Academy Original",cost:0,description:"The classic midnight academy look."},
 {id:"forest",name:"Evergreen",cost:150,description:"A calm forest palette with mint highlights."},
 {id:"sunset",name:"Solar Flare",cost:250,description:"Warm amber and coral for a bold new look."},
 {id:"ice",name:"Glacier",cost:350,description:"Cool blue tones and crisp icy accents."},
 {id:"violet",name:"After Hours",cost:450,description:"Deep plum surfaces with electric violet details."}
];
function applyTheme(){document.body.dataset.theme=progress.activeTheme||"default"}
function renderThemeStore(){
 const balance=document.querySelector("#theme-xp-balance"),store=document.querySelector("#theme-store");
 if(balance)balance.textContent="✦ "+progress.xp+" XP";
 if(!store)return;
 store.querySelectorAll(".theme-action").forEach(button=>{
  const item=themeCatalog.find(theme=>theme.id===button.dataset.theme);if(!item)return;
  const owned=progress.ownedThemes.includes(item.id),active=progress.activeTheme===item.id;
  button.textContent=active?"✓ Currently active":owned?"Use theme":("Unlock · "+item.cost+" XP");
  button.disabled=active||(!owned&&progress.xp<item.cost);
  button.classList.toggle("button-primary",active);
  const state=button.closest(".theme-card")?.querySelector(".theme-state");
  if(state)state.textContent=active?"ACTIVE":owned?"UNLOCKED":(item.cost+" XP");
 });
}
document.querySelectorAll(".theme-action").forEach(button=>button.addEventListener("click",()=>{
 const item=themeCatalog.find(theme=>theme.id===button.dataset.theme);if(!item)return;
 if(!progress.ownedThemes.includes(item.id)){
  if(progress.xp<item.cost){showToast("You need "+(item.cost-progress.xp)+" more XP.");return}
  progress.xp-=item.cost;progress.ownedThemes.push(item.id);
  progress.history.unshift({label:"Unlocked "+item.name+" theme",xp:0,date:new Date().toLocaleDateString()});
 }
 progress.activeTheme=item.id;saveProgress();applyTheme();renderThemeStore();
 showToast(item.id==="default"?"Academy Original applied.":item.name+" theme unlocked and applied!");
}));

function exportProgress(){
  const backup={application:"AI Academy",schemaVersion:progressSchemaVersion,exportedAt:new Date().toISOString(),progress};
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),link=document.createElement("a");
  link.href=url;link.download="ai-academy-progress-backup.json";document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  showToast("Progress backup exported.");
}
function importProgressFile(file){
  if(!file)return;
  if(file.size>1024*1024){showToast("That backup is too large to import.");return}
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const parsed=JSON.parse(String(reader.result));
      const data=parsed&&parsed.application==="AI Academy"?parsed.progress:parsed;
      if(!data||typeof data!=="object"||Array.isArray(data)||!data.completed||typeof data.completed!=="object"||Array.isArray(data.completed)||!Number.isFinite(data.xp)||data.xp<0||data.xp>100000000)throw new Error("Invalid backup structure");
      if(Object.keys(data.completed).length>500||Object.keys(data.missions||{}).length>100)throw new Error("Backup contains unexpected data");
      if(!confirm("Replace the progress saved in this browser with the selected AI Academy backup?"))return;
      progress=normalizeProgress(data);saveProgress();
      if(typeof cityUnlocks==="function")cityUnlocks();if(typeof renderMissions==="function")renderMissions();
      showToast("Progress backup restored.");
    }catch(error){showToast("That file is not a valid AI Academy progress backup.");}
  };
  reader.onerror=()=>showToast("The backup file could not be read.");
  reader.readAsText(file);
}
const importPicker=document.createElement("input");
importPicker.type="file";importPicker.accept=".json,application/json";importPicker.setAttribute("aria-label","Choose AI Academy progress backup");importPicker.hidden=true;
importPicker.addEventListener("change",()=>{importProgressFile(importPicker.files&&importPicker.files[0]);importPicker.value=""});
document.body.appendChild(importPicker);
document.querySelector("#export-data").onclick=exportProgress;
const dataTools=document.querySelector(".data-tools > div:last-child");
if(dataTools&&!document.querySelector("#import-data")){
  const importButton=document.createElement("button");importButton.type="button";importButton.className="button button-outline";importButton.id="import-data";importButton.textContent="Import backup";
  dataTools.insertBefore(importButton,document.querySelector("#export-data"));
  importButton.addEventListener("click",()=>importPicker.click());
}
document.querySelector("#reset-data").onclick=()=>{
  if(confirm("Reset all AI Academy progress saved in this browser? This cannot be undone. Export a backup first if you may want to restore it.")){
    progress=freshProgress();progress.schemaVersion=progressSchemaVersion;saveProgress();
    if(typeof cityUnlocks==="function")cityUnlocks();if(typeof renderMissions==="function")renderMissions();
    showToast("Progress reset.");
  }
};
renderProgress();
applyTheme();
if(typeof cityUnlocks==="function")cityUnlocks();
if(typeof renderMissions==="function")renderMissions();


/* Interactive neural network: pointer movement gently pulls nearby nodes and bends their connections. */
(function drawNeuralParticles(){
  const canvas=document.querySelector("#neural-particles");
  if(!canvas)return;
  const context=canvas.getContext("2d");
  if(!context)return;
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero=canvas.parentElement;
  let width=0,height=0,points=[],frame=0,raf=0;
  const pointer={x:0,y:0,targetX:0,targetY:0,active:false};
  const makePoints=()=>{
    const count=Math.max(115,Math.min(190,Math.round(width*height/1650)));
    points=Array.from({length:count},()=>{
      const z=Math.random()*2-1,angle=Math.random()*Math.PI*2;
      const ring=Math.sqrt(1-z*z);
      return {x:Math.cos(angle)*ring,y:z,z:Math.sin(angle)*ring,phase:Math.random()*Math.PI*2,size:Math.random()*1.25+.55};
    });
  };
  const resize=()=>{
    const bounds=hero.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,1.8);
    width=bounds.width;height=bounds.height;
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    context.setTransform(ratio,0,0,ratio,0,0);
    makePoints();draw();
  };
  const draw=()=>{
    context.clearRect(0,0,width,height);
    pointer.x+=(pointer.targetX-pointer.x)*.075;
    pointer.y+=(pointer.targetY-pointer.y)*.075;
    const radius=Math.min(width,height)*.43;
    const rotation=reduceMotion?0:frame*.0018;
    const tilt=reduceMotion?0:Math.sin(frame*.0011)*.12;
    const projected=points.map(p=>{
      const x=p.x*Math.cos(rotation)-p.z*Math.sin(rotation);
      const z=p.x*Math.sin(rotation)+p.z*Math.cos(rotation);
      const y=p.y*Math.cos(tilt)-z*Math.sin(tilt);
      const depth=p.y*Math.sin(tilt)+z*Math.cos(tilt);
      let sx=width/2+x*radius,sy=height/2+y*radius;
      const dx=sx-pointer.x,dy=sy-pointer.y,d=Math.hypot(dx,dy);
      if(pointer.active&&d<radius*.82){
        const influence=(1-d/(radius*.82));
        const pull=influence*influence*42;
        sx-=dx/(d||1)*pull;sy-=dy/(d||1)*pull;
      }
      return {x:sx,y:sy,depth,scale:.72+(depth+1)*.28,size:p.size};
    });
    const maxDistance=Math.max(72,Math.min(112,width*.19));
    for(let i=0;i<projected.length;i++){
      const p=projected[i];
      for(let j=i+1;j<projected.length;j++){
        const q=projected[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
        if(d<maxDistance){
          const opacity=(1-d/maxDistance)*(.13+Math.max(0,p.depth+q.depth)*.065);
          context.strokeStyle="rgba(105,205,239,"+opacity+")";
          context.lineWidth=.65;context.beginPath();context.moveTo(p.x,p.y);context.lineTo(q.x,q.y);context.stroke();
        }
      }
    }
    projected.forEach((p,i)=>{
      const pulse=.72+Math.sin(frame*.025+points[i].phase)*.2;
      const r=p.size*p.scale*(pointer.active&&Math.hypot(p.x-pointer.x,p.y-pointer.y)<85?1.65:1);
      context.beginPath();context.fillStyle="rgba(174,239,255,"+(pulse*(.58+Math.max(0,p.depth)*.2))+")";
      context.shadowBlur=10+Math.max(0,p.depth)*8;context.shadowColor="#64d9f5";
      context.arc(p.x,p.y,r,0,Math.PI*2);context.fill();
    });
    context.shadowBlur=0;
    if(pointer.active){
      const glow=context.createRadialGradient(pointer.x,pointer.y,0,pointer.x,pointer.y,90);
      glow.addColorStop(0,"rgba(84,207,242,.12)");glow.addColorStop(1,"rgba(84,207,242,0)");
      context.fillStyle=glow;context.beginPath();context.arc(pointer.x,pointer.y,90,0,Math.PI*2);context.fill();
    }
    frame++;
    if(!reduceMotion)raf=requestAnimationFrame(draw);
  };
  hero.addEventListener("pointermove",event=>{
    if(event.pointerType==="touch")return;
    const bounds=hero.getBoundingClientRect();
    pointer.targetX=event.clientX-bounds.left;pointer.targetY=event.clientY-bounds.top;pointer.active=true;
    if(reduceMotion)draw();
  });
  hero.addEventListener("pointerleave",()=>{pointer.active=false;if(reduceMotion)draw()});
  if("ResizeObserver" in window){new ResizeObserver(resize).observe(hero)}else window.addEventListener("resize",resize,{passive:true});
  resize();
})();

/* Keep the illustrated map and district cards in sync with progression. */
function cityUnlocks(){
  const done={data:!!progress.completed["city-data"],prompt:!!progress.completed["city-prompt"],ethics:!!progress.completed["city-ethics"],tower:!!progress.completed["city-tower"],central:!!progress.completed["city-central"]};
  const available={data:true,prompt:true,ethics:true,tower:true,central:true};
  Object.keys(available).forEach(id=>{
    document.querySelectorAll('[data-district="'+id+'"]').forEach(button=>{
      button.disabled=false;button.classList.remove("locked");button.classList.toggle("completed",done[id]);
      const status=button.querySelector("em");if(status)status.textContent=done[id]?"CLEARED ✓":"ENTER ↗";
    });
  });
  const tower=document.querySelector("#district-tower"),central=document.querySelector("#district-central");
  if(tower){tower.classList.remove("locked");tower.classList.toggle("completed",done.tower);tower.querySelector(".district-id").textContent=done.tower?"DISTRICT 04 / CLEARED":"DISTRICT 04 / OPEN";const b=tower.querySelector(".district-open");b.disabled=false;b.textContent=done.tower?"Replay challenge":"Enter challenge ↗";}
  if(central){central.classList.remove("locked");central.classList.toggle("completed",done.central);central.querySelector(".district-id").textContent=done.central?"DISTRICT 05 / CLEARED":"DISTRICT 05 / OPEN";const b=central.querySelector(".district-open");b.disabled=false;b.textContent=done.central?"Replay final review":"Enter final review ↗";}
  ["data","prompt","ethics"].forEach(id=>{const card=document.querySelector('#city .district-card [data-district="'+id+'"]')?.closest(".district-card");if(card)card.classList.toggle("completed",done[id]);});
  const count=document.querySelector("#city-cleared-count");if(count)count.textContent=Object.values(done).filter(Boolean).length+" / 5";
}
cityUnlocks();

/* The map pins are real controls, not decorative markers. */
document.querySelectorAll(".map-district[data-district], #city .district-open[data-district]").forEach(button=>{
  button.onclick=event=>{event.preventDefault();event.stopPropagation();openDistrict(button.dataset.district);};
});
/* Myth or Machine: a short evidence-based knowledge game. */
(function startMythGame(){
 const cases=[
  ["AI systems always understand what they say.","myth","AI can produce fluent text without human-like understanding. A confident tone is not proof of comprehension."],
  ["A model can perform poorly when its training data misses important situations.","fact","Models learn from the examples and signals they receive. Missing conditions can lead to unreliable predictions."],
  ["A more detailed prompt guarantees a correct answer.","myth","Clear prompts can improve relevance, but they cannot guarantee truth. Important claims still need verification."],
  ["Two AI systems can give different answers to the same question.","fact","Models, settings, training data, and random sampling can differ, so outputs are not always identical."],
  ["If an AI tool is accurate overall, it must be equally accurate for everyone.","myth","Overall accuracy can hide uneven performance across groups or conditions. Evaluation should look for gaps."]
 ];
 let round=0,score=0,answered=false;
 const statement=document.querySelector("#myth-statement"),feedback=document.querySelector("#myth-feedback"),next=document.querySelector("#myth-next"),progressLabel=document.querySelector("#myth-progress"),scoreLabel=document.querySelector("#myth-score"),track=document.querySelector("#myth-track-fill"),stamp=document.querySelector(".myth-stamp");
 if(!statement||!next)return;
 const render=()=>{answered=false;statement.textContent=cases[round][0];feedback.textContent="Make a call to reveal the evidence.";feedback.className="myth-feedback";next.disabled=true;next.textContent=round===4?"See results →":"Next case →";progressLabel.textContent="ROUND "+String(round+1).padStart(2,"0")+" / 05";scoreLabel.textContent=score+" CORRECT";track.style.width=(round/5*100)+"%";stamp.textContent="CASE FILE "+String(round+1).padStart(3,"0");document.querySelectorAll(".myth-answer").forEach(b=>{b.disabled=false;b.classList.remove("correct","incorrect")})};
 document.querySelectorAll(".myth-answer").forEach(button=>button.addEventListener("click",()=>{if(answered)return;answered=true;const correct=button.dataset.myth===cases[round][1];if(correct)score++;document.querySelectorAll(".myth-answer").forEach(b=>{b.disabled=true;if(b.dataset.myth===cases[round][1])b.classList.add("correct");else if(b===button)b.classList.add("incorrect")});feedback.textContent=(correct?"Correct. ":"Not quite. ")+cases[round][2];feedback.classList.add(correct?"is-correct":"is-review");scoreLabel.textContent=score+" CORRECT";next.disabled=false;track.style.width=((round+1)/5*100)+"%"}));
 next.addEventListener("click",()=>{if(!answered)return;if(round===4){const area=document.querySelector("#myth-card");area.innerHTML='<span class="myth-stamp">FIELD REPORT / COMPLETE</span><h3>'+score+' out of 5 cases solved.</h3><p class="myth-feedback is-correct">'+(score===5?"Perfect investigation. You separated every claim from the evidence.":score>=3?"Good work. Review the explanations and sharpen your AI fact-checking instincts.":"Keep investigating. The explanations are a good place to start.")+'</p><button type="button" class="button button-primary" id="myth-replay">Run the cases again</button>';award("myth-machine","Myth or Machine completed",20);document.querySelector("#myth-replay").onclick=()=>location.reload();return}round++;render()});
 render();
})();


/* Neural Network Studio: a transparent single-neuron learning simulation. */
function openNeural(){
 const area=document.querySelector("#lab-workspace");area.classList.remove("hidden");
 area.innerHTML=`<span class="mini-label">EXPERIMENT 05 / NEURAL NETWORK STUDIO</span><h2>See how a tiny AI decision works.</h2><p>Think of a neuron as a small decision point. It receives clues, gives each clue an importance score, adds them together, and checks whether the total reaches a cutoff. Move the sliders to see what changes.</p><div class="neuron-layout"><div class="neuron-controls"><h3>01 / CHOOSE THE CLUES</h3><label>Study time <strong id="signal-study-value">80%</strong><input id="signal-study" type="range" min="0" max="100" value="80"></label><label>Practice questions <strong id="signal-practice-value">60%</strong><input id="signal-practice" type="range" min="0" max="100" value="60"></label><label>Sleep quality <strong id="signal-sleep-value">40%</strong><input id="signal-sleep" type="range" min="0" max="100" value="40"></label><h3>02 / HOW IMPORTANT IS EACH CLUE?</h3><label>Study importance <strong id="weight-study-value">0.8</strong><input id="weight-study" type="range" min="-10" max="10" value="8"></label><label>Practice importance <strong id="weight-practice-value">1.0</strong><input id="weight-practice" type="range" min="-10" max="10" value="10"></label><label>Sleep importance <strong id="weight-sleep-value">0.5</strong><input id="weight-sleep" type="range" min="-10" max="10" value="5"></label><label>Decision cutoff <strong id="neuron-threshold-value">1.00</strong><input id="neuron-threshold" type="range" min="0" max="200" value="100"></label></div><div class="neuron-visual"><span class="mini-label">LIVE EXAMPLE / ONE DECISION POINT</span><svg viewBox="0 0 520 310" role="img" aria-label="Three input signals connect to one neuron and an output"><path id="edge-study" d="M90 65 L260 155" /><path id="edge-practice" d="M90 155 L260 155" /><path id="edge-sleep" d="M90 245 L260 155" /><path id="edge-output" d="M330 155 L450 155" /><circle cx="65" cy="65" r="28"/><circle cx="65" cy="155" r="28"/><circle cx="65" cy="245" r="28"/><circle cx="295" cy="155" r="42" class="neuron-core"/><circle cx="465" cy="155" r="28" class="neuron-output"/><text x="65" y="70" text-anchor="middle">S</text><text x="65" y="160" text-anchor="middle">P</text><text x="65" y="250" text-anchor="middle">Z</text><text x="295" y="160" text-anchor="middle">Σ</text><text x="465" y="160" text-anchor="middle" id="neuron-output-letter">0</text><text x="65" y="25" text-anchor="middle" class="svg-caption">INPUTS</text><text x="295" y="88" text-anchor="middle" class="svg-caption">NEURON</text><text x="465" y="108" text-anchor="middle" class="svg-caption">OUTPUT</text></svg><div class="neuron-result"><div><span class="mini-label">COMBINED SCORE</span><strong id="neuron-sum">1.24</strong></div><div><span class="mini-label">DECISION</span><strong id="neuron-activation">ON</strong></div></div><p id="neuron-explanation">The combined score is compared with the cutoff. If it reaches the cutoff, the decision point turns on.</p><button type="button" class="button button-outline" id="neuron-reset">Reset experiment</button></div></div><p class="neuron-note">This is a teaching model, not a full neural network. The study examples are only practice clues. This is not a real prediction about a person or their grades.</p>`;
 const ids=["study","practice","sleep"];
 const update=()=>{let sum=0;ids.forEach(id=>{const input=Number(document.querySelector("#signal-"+id).value)/100,weight=Number(document.querySelector("#weight-"+id).value)/10;sum+=input*weight;document.querySelector("#signal-"+id+"-value").textContent=Math.round(input*100)+"%";document.querySelector("#weight-"+id+"-value").textContent=weight.toFixed(1);const edge=document.querySelector("#edge-"+id);edge.style.strokeWidth=String(1+Math.abs(weight)*1.1);edge.style.opacity=String(.25+Math.abs(weight)/14);edge.style.stroke=weight<0?"#ff8a91":"#43d9e8"});const threshold=Number(document.querySelector("#neuron-threshold").value)/100,active=sum>=threshold;document.querySelector(".neuron-output").classList.toggle("active",active);document.querySelector("#edge-output").style.stroke=active?"#38c9a5":"#657d96";document.querySelector("#edge-output").style.strokeWidth=active?"4":"2";document.querySelector("#neuron-threshold-value").textContent=threshold.toFixed(2);document.querySelector("#neuron-sum").textContent=sum.toFixed(2);document.querySelector("#neuron-activation").textContent=active?"ON":"OFF";document.querySelector("#neuron-output-letter").textContent=active?"1":"0";document.querySelector(".neuron-output").classList.toggle("active",active);document.querySelector("#neuron-explanation").textContent="Combined score "+sum.toFixed(2)+" is "+(active?"at or above":"below")+" the "+threshold.toFixed(2)+" cutoff, so the decision point is "+(active?"on.":"off.");};
 area.querySelectorAll("input[type=range]").forEach(input=>input.addEventListener("input",update));area.querySelector("#neuron-reset").onclick=()=>{const defaults={"signal-study":80,"signal-practice":60,"signal-sleep":40,"weight-study":8,"weight-practice":10,"weight-sleep":5,"neuron-threshold":100};Object.entries(defaults).forEach(([id,value])=>area.querySelector("#"+id).value=value);update()};update();area.scrollIntoView({behavior:"smooth"});
}


/* AI City district campaigns: five connected field tests per district. */
const cityCampaigns = {
 data:{title:"Data District · Pattern Patrol",tests:[
 ["A weather model was trained only on summer temperatures. What is its biggest weakness?",["It may struggle with winter conditions","It will always predict the same value","It no longer needs testing"],0,"The model has not learned from winter examples. Training data should cover the conditions the model will face."],
 ["A dataset contains 900 examples of cats and 10 examples of dogs. What should you investigate?",["Whether the classes are imbalanced","Whether the file name is short","Whether the computer is fast"],0,"A model may learn the majority class better. Check class balance and collect representative examples."],
 ["A training image is labeled 'dog' but clearly shows a cat. What is this?",["A mislabeled example","A validation score","A feature weight"],0,"Incorrect labels teach the model the wrong relationship. Data quality matters as much as quantity."],
 ["Why keep some examples separate from training?",["To test performance on unseen data","To make the training score look higher","To avoid checking errors"],0,"A held-out test set gives a more honest estimate of how the model handles new examples."],
 ["A model works well in daylight but poorly at night. What is a useful next step?",["Add and evaluate representative night examples","Remove every night-time prediction","Assume the model is accurate everywhere"],0,"The data and evaluation should include the lighting conditions where the model will actually be used."]
 ]},
 prompt:{title:"Prompt Plaza · Signal Workshop",tests:[
 ["Which prompt gives the clearest task?",["Explain photosynthesis in three steps for a middle-school student","Tell me about plants","Make it good"],0,"A clear task and audience help the model produce a more relevant response."],
 ["You need current information. What should you add to your workflow?",["Ask for sources and verify them independently","Assume the first answer is current","Ask the model to sound confident"],0,"Prompts can request sources, but you still need to check whether those sources are real and up to date."],
 ["What does useful context do?",["Explains the situation and constraints","Guarantees the answer is true","Makes every answer shorter"],0,"Context helps the model understand the purpose, audience, and boundaries of the task."],
 ["You want a comparison table. What should you specify?",["The items, criteria, and table format","Only the word 'compare'","A request for the longest possible answer"],0,"Naming the comparison criteria and desired format makes the output easier to evaluate."],
 ["The response ignores an important requirement. What should you do?",["Clarify the missing requirement and ask for a revision","Use it anyway","Assume the model knows what you meant"],0,"Iterative prompting lets you point out what is missing and refine the result."]
 ]},
 ethics:{title:"Ethics Avenue · Trust Investigation",tests:[
 ["An AI study app asks for a student's home address without explaining why. What is the concern?",["Unnecessary collection of personal data","The app needs a brighter design","The model needs more colors"],0,"Collect only data needed for a clear purpose, explain the use, and protect it."],
 ["A hiring model ranks one group lower than others. What should happen?",["Audit outcomes and investigate the cause","Hide the results","Assume the model is neutral"],0,"Measure performance across groups and investigate whether data or design choices create unfair outcomes."],
 ["An AI tool gives a confident but incorrect answer. What is the best response?",["Verify important claims before relying on it","Treat confidence as proof","Share it without checking"],0,"Fluent or confident wording does not guarantee accuracy. Verify important information."],
 ["A school uses AI to help grade assignments. Which safeguard matters?",["Keep human review and a way to challenge errors","Let the tool make every final decision","Never tell students AI is involved"],0,"High-impact decisions need accountability, transparency, and meaningful human oversight."],
 ["A tool performs poorly for some users. What should the team do?",["Investigate the performance gap and improve testing","Ignore it because the average score is high","Remove the affected users from evaluation"],0,"Overall averages can hide unequal outcomes. Evaluate across relevant groups and conditions."]
 ]},
 central:{title:"Academy Central · Responsible Launch Review",tests:[
 ["A school wants to launch an AI study assistant. What should happen first?",["Test it with representative examples and clear safeguards","Launch after one impressive demo","Collect every student detail just in case"],0,"A responsible launch starts with evaluation, privacy protections, transparency, and a plan for human support."],
 ["The assistant sometimes invents references. What should the school do?",["Tell students to verify sources and test citation reliability","Encourage students to trust every citation","Hide the limitation"],0,"Known limitations should be explained, and important references should be independently checked."],
 ["Students ask how their chat data is stored. What should the provider offer?",["A clear explanation of data use, retention, and controls","A vague promise that everything is fine","No information"],0,"People should understand what data is collected, why, how long it is kept, and what choices they have."],
 ["A student says the AI recommendation is unfair. What is the best process?",["Provide a human review and a way to challenge the result","Tell the student the algorithm cannot be wrong","Delete the complaint"],0,"Accountability includes a meaningful route to review and correct potentially harmful outcomes."],
 ["After launch, what should the team continue doing?",["Monitor performance, gather feedback, and re-evaluate risks","Assume the first test lasts forever","Stop checking once the tool is popular"],0,"AI systems and real-world conditions change. Ongoing monitoring helps identify new failures and risks."]
 ]}
};
function openDataWorkshop(){
 const area=document.querySelector("#city-challenge");if(!area)return;
 area.classList.remove("hidden");
 const records=[
  {id:"A-014",sample:"Clear photo · cat",label:"CAT",note:"Sharp image; subject is easy to identify.",action:"keep",why:"This is a clear, correctly labeled example. Keep it in the training set."},
  {id:"B-032",sample:"Clear photo · dog",label:"CAT",note:"The image clearly shows a dog, not a cat.",action:"fix",why:"The image is useful, but its label is wrong. Correct the label before training."},
  {id:"C-018",sample:"Clear photo · cat",label:"CAT",note:"Exact duplicate of record A-014.",action:"remove",why:"Exact duplicates can give one example too much influence. Remove the repeated copy."},
  {id:"D-041",sample:"Dark, blurry photo",label:"DOG",note:"The subject is difficult to identify confidently.",action:"review",why:"Do not guess a label. Set this example aside for a person to review."},
  {id:"E-006",sample:"Clear photo · dog",label:"DOG",note:"Different angle and background; label matches.",action:"keep",why:"This is a useful, varied example with a correct label. Keep it."},
  {id:"F-022",sample:"Clear photo · cat",label:"DOG",note:"The subject is clearly a cat.",action:"fix",why:"Correct the label to CAT. Incorrect labels teach the model the wrong pattern."}
 ];
 const actionLabels={keep:"Keep",fix:"Correct label",remove:"Remove duplicate",review:"Flag for review"};
 let decisions={},score=0;
 const render=()=>{
  const complete=Object.keys(decisions).length;
  area.innerHTML='<div class="data-workshop"><div class="district-run-head"><div><span class="mini-label">DATA DISTRICT / HANDS-ON DATA AUDIT</span><h2>Clean the training dataset.</h2><p>You are reviewing examples before a model learns from them. Choose what should happen to each record—keep it, correct it, remove a duplicate, or send it for review.</p></div><div class="district-run-score"><b>'+complete+' / 6</b><small>RECORDS REVIEWED</small></div></div><div class="data-audit-progress"><span style="width:'+(complete/6*100)+'%"></span></div><div class="data-record-list">'+records.map((r,i)=>'<article class="data-record '+(decisions[i]?"reviewed":"")+'"><div class="data-record-id">'+r.id+'</div><div class="data-record-info"><b>'+r.sample+'</b><span>Current label: <strong>'+r.label+'</strong></span><small>'+r.note+'</small><p class="data-record-feedback" id="data-record-feedback-'+i+'">'+(decisions[i]?decisions[i].message:"Choose the right data action below.")+'</p></div><div class="data-record-actions">'+Object.keys(actionLabels).map(action=>'<button type="button" class="data-action '+(decisions[i]?.action===action?"chosen":"")+'" data-clean-index="'+i+'" data-clean-action="'+action+'" '+(decisions[i]?"disabled":"")+'>'+actionLabels[action]+'</button>').join("")+'</div></article>').join("")+'</div><div id="data-audit-result" aria-live="polite"></div><div class="data-audit-footer"><span>'+score+' correct decisions so far</span><button type="button" class="button button-outline" id="data-audit-reset">Reset audit</button></div></div>';
  area.querySelectorAll("[data-clean-action]").forEach(button=>button.onclick=()=>{
   const i=Number(button.dataset.cleanIndex);if(decisions[i])return;
   const record=records[i],action=button.dataset.cleanAction,correct=action===record.action;
   if(correct)score++;
   decisions[i]={action,correct,message:(correct?"Good call. ":"Not quite. ")+record.why};
   render();
   if(Object.keys(decisions).length===records.length)finish();
  });
  area.querySelector("#data-audit-reset").onclick=()=>{decisions={};score=0;render()};
 };
 const finish=()=>{
  const passed=score>=4;
  area.querySelector("#data-audit-result").innerHTML='<section class="data-audit-report"><span class="mini-label">DATASET AUDIT / '+(passed?"PASSED":"REVIEW NEEDED")+'</span><h3>'+score+' of 6 decisions correct</h3><p>'+(passed?"Your dataset is in better shape: you kept useful examples, corrected labels, removed a duplicate, and flagged uncertain data.":"Review the feedback on each record and try the audit again. A reliable model starts with reliable examples.")+'</p><button type="button" class="button button-primary" id="data-audit-done">Return to AI City ↗</button><button type="button" class="button button-outline" id="data-audit-retry">Run audit again</button></section>';
  if(passed&&!progress.completed["city-data"])award("city-data","Data District completed",20);
  cityUnlocks();
  area.querySelector("#data-audit-done").onclick=()=>{area.classList.add("hidden");document.querySelector(".city-map-shell").scrollIntoView({behavior:"smooth"})};
  area.querySelector("#data-audit-retry").onclick=()=>{decisions={};score=0;render()};
 };
 render();area.scrollIntoView({behavior:"smooth",block:"start"});
}

function openLaunchReview(){
 const area=document.querySelector("#city-challenge");if(!area)return;
 area.classList.remove("hidden");
 const cases=[
  {title:"The accuracy problem",brief:"During a school pilot, the study assistant gives a confident but incorrect explanation of photosynthesis. Several students repeat the mistake in their notes.",question:"What should the review team do first?",choices:["Add answer flags, verify key explanations, and correct the source.","Keep the pilot running and ask students to double-check answers.","Remove detailed explanations but leave the answer process unchanged."],correct:0,why:"The issue is not just tone. Students need a way to identify errors, and the team needs a process to verify and correct important information.",impact:"Accuracy safeguards and a correction process"},
  {title:"The privacy concern",brief:"The assistant stores students’ names, full chat histories, and unrelated profile details—even though it only needs the topic they are studying.",question:"Which change best reduces the risk?",choices:["Keep all profile details in case future features need them.","Collect study-related data only and explain its use clearly.","Move the data policy to a longer document students can request."],correct:1,why:"Limiting collection reduces unnecessary exposure. Students should understand what is collected, why it is needed, and who can access it.",impact:"Data minimization and clear notice"},
  {title:"The uneven results",brief:"A review finds that the assistant gives less useful explanations to students who are learning English than to students who are fluent English speakers.",question:"What is the strongest next step?",choices:["Trust the overall score and continue the current rollout.","Ask only high-scoring students whether the tool feels fair.","Test with varied learners, compare results, and fix weak areas."],correct:2,why:"An overall score can hide differences between groups. The team should investigate the gap with representative testing and improve the experience.",impact:"Fairness testing across different learners"},
  {title:"The high-stakes decision",brief:"A school administrator suggests using the assistant’s recommendation as the only basis for deciding which students receive extra academic support.",question:"What should the team recommend?",choices:["Allow automatic decisions when the model score is high.","Keep human review and let students challenge mistakes.","Use model results only when staff are unavailable."],correct:1,why:"A tool can support a decision, but people must remain accountable—especially when the outcome affects students’ opportunities.",impact:"Human review and an appeal process"}
 ];
 let index=0,score=0,locked=false;
 const render=()=>{
  locked=false;const item=shuffleQuestionOptions(cases[index]);
  area.innerHTML='<div class="launch-review"><div class="district-run-head"><div><span class="mini-label">DISTRICT 05 / ACADEMY CENTRAL · FINAL FIELD REVIEW</span><h2>Make the launch decision.</h2><p>You are the final review team for a school AI study assistant. Investigate each incident, choose a practical response, and decide whether the tool is ready for a limited pilot.</p></div><div class="launch-score"><b>'+score+'</b><small>OF 4 DECISIONS</small></div></div><div class="district-progress">'+cases.map((x,i)=>'<i class="'+(i<index?"passed":i===index?"current":"")+'"></i>').join("")+'</div><div class="district-question"><span class="mini-label">INCIDENT '+String(index+1).padStart(2,"0")+' / 04</span><h3>'+item.title+'</h3><p>'+item.brief+'</p><h3>'+item.question+'</h3><div class="answer-list">'+item.choices.map((choice,i)=>'<button type="button" class="answer-option" data-launch-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+choice+'</button>').join("")+'</div><div id="launch-guidance" aria-live="polite"></div><button type="button" class="button button-primary hidden" id="launch-next">'+(index===cases.length-1?"See final decision →":"Next incident →")+'</button></div>';
  area.querySelectorAll("[data-launch-answer]").forEach(button=>button.onclick=()=>{
   if(locked)return;locked=true;
   const correct=Number(button.dataset.launchAnswer)===item.correct;
   if(correct)score++;
   area.querySelectorAll("[data-launch-answer]").forEach(choice=>{choice.disabled=true;if(Number(choice.dataset.launchAnswer)===item.correct)choice.classList.add("correct");else if(choice===button)choice.classList.add("incorrect")});
   area.querySelector("#launch-guidance").innerHTML='<p class="feedback">'+(correct?"Good decision. ":"Review the evidence. ")+item.why+'</p><p class="muted"><b>Safeguard:</b> '+item.impact+'</p>';
   area.querySelector("#launch-next").classList.remove("hidden");
  });
  area.querySelector("#launch-next").onclick=()=>{if(index<cases.length-1){index++;render()}else finish()};
 };
 const finish=()=>{
  const passed=score>=3;
  area.innerHTML='<div class="launch-review"><span class="mini-label">ACADEMY CENTRAL / FINAL REVIEW REPORT</span><h2>'+(passed?"Controlled pilot approved.":"Launch paused for more work.")+'</h2><div class="district-finish-score"><b>'+score+' / 4</b><span>DECISIONS CORRECT · '+(passed?"PASS":"3 REQUIRED TO PASS")+'</span></div><p>'+(passed?"Your team identified the major risks and chose practical safeguards. Approve a limited pilot with monitoring, student feedback, and a clear pause plan.":"The review found gaps in the launch plan. Revisit the explanations, strengthen the safeguards, and run the review again.")+'</p><div class="prompt-assignment"><strong>Launch conditions</strong><ul><li>Collect only information needed for learning.</li><li>Check important answers and provide a correction process.</li><li>Compare outcomes across different learners.</li><li>Keep a responsible person in control of important decisions.</li></ul></div><button type="button" class="button button-primary" id="launch-finish" '+(!passed?"disabled":"")+'>Complete Academy Central · 30 XP</button><button type="button" class="button button-outline" id="launch-retry">Review the cases again</button><p id="launch-report" aria-live="polite">'+(passed?"You passed the final review.":"You need at least 3 correct decisions to pass.")+'</p></div>';
  area.querySelector("#launch-finish").onclick=()=>{if(!passed)return;if(!progress.completed["city-central"])award("city-central","Academy Central completed",30);cityUnlocks();area.querySelector("#launch-report").textContent="Final review complete. Your Academy City route is finished."};
  area.querySelector("#launch-retry").onclick=()=>{index=0;score=0;render()};
 };
 render();area.scrollIntoView({behavior:"smooth",block:"start"});
}

function openPromptWorkshop(area){
 area.classList.remove("hidden");
 area.innerHTML='<div class="district-run-head"><div><span class="mini-label">PROMPT PLAZA / WRITING CHALLENGE</span><h2>Your assignment: write the tutor prompt.</h2><p>You are helping a high-school student prepare for a biology test on cell structure in five days. They can study for 45 minutes each day and want active-recall practice. Write one prompt that asks an AI tutor to create a useful study plan.</p></div></div><div class="prompt-assignment"><strong>What your prompt needs to request</strong><ul><li>A five-day, day-by-day study plan for cell structure.</li><li>Activities that fit into 45 minutes each day.</li><li>Simple explanations and active-recall practice.</li><li>A 10-question review quiz with an answer key.</li><li>Accurate information; the tutor should not invent facts.</li></ul></div><div class="forge-test-grid city-forge-grid"><div class="forge-fields"><label for="city-prompt-draft">Write your complete prompt<textarea id="city-prompt-draft" rows="10" placeholder="You are an AI biology tutor. Create..."></textarea></label><div class="forge-test-actions"><button type="button" class="button button-outline" id="city-copy-prompt">Copy my prompt</button><button type="button" class="button button-primary" id="city-prompt-grade">Grade my prompt</button></div><p class="forge-small-note" id="city-copy-status" aria-live="polite"></p></div><div class="forge-preview"><span class="mini-label">TEST RESULTS</span><div class="forge-test-score"><strong id="city-prompt-score">—</strong><span>/ 100</span></div><div class="quality-meter"><span id="city-prompt-meter"></span></div><b id="city-prompt-status">Waiting for a test</b><p id="city-prompt-feedback">Write your prompt, then grade it to see the results.</p><ul class="forge-checklist" id="city-prompt-rubric"><li>○ Clear task <span>20 pts</span></li><li>○ Scenario details <span>20 pts</span></li><li>○ Audience <span>15 pts</span></li><li>○ Output structure <span>15 pts</span></li><li>○ Time and activity limits <span>15 pts</span></li><li>○ Quiz and accuracy checks <span>15 pts</span></li></ul><p id="city-prompt-advice">You need 70 / 100 to clear this district. Revise and grade again as needed.</p></div></div><div class="prompt-workshop-actions"><span id="prompt-ready-status">Pass mark: 70 / 100</span><button type="button" class="button button-primary" id="city-prompt-complete" disabled>Complete Prompt Plaza ↗</button></div>';
 const draft=area.querySelector("#city-prompt-draft"),done=area.querySelector("#city-prompt-complete");
 const criteria=[
  ["Clear task",20,t=>/\b(create|write|build|design|make|generate|prepare|develop|plan|teach|explain)\b/i.test(t)],
  ["Scenario details",20,t=>/\b(biology|cell structure|cells)\b/i.test(t)&&/\b(five|5)[ -]day/i.test(t)],
  ["Audience",15,t=>/\b(high.school student|student|learner|beginner|grade)\b/i.test(t)],
  ["Output structure",15,t=>/\b(day.by.day|daily|schedule|table|plan|organized|organised|sections)\b/i.test(t)],
  ["Time and activity limits",15,t=>/\b(45 minutes|45.minute|45 min)\b/i.test(t)&&/\b(active recall|flashcard|retrieval practice|practice questions|quiz|review questions)\b/i.test(t)],
  ["Quiz and accuracy checks",15,t=>/\b(quiz|questions|multiple.choice|mcq)\b/i.test(t)&&/\b(answer key|answers|verify|accurate|don't invent|do not invent|reliable sources|check)\b/i.test(t)]
 ];
 let passed=false;
 const grade=()=>{
  const text=draft.value.trim().toLowerCase(),results=criteria.map(([name,points,check])=>({name,points,ok:check(text)}));
  const score=results.reduce((total,item)=>total+(item.ok?item.points:0),0);
  area.querySelector("#city-prompt-score").textContent=score;
  area.querySelector("#city-prompt-meter").style.width=score+"%";
  area.querySelector("#city-prompt-rubric").innerHTML=results.map(item=>'<li class="'+(item.ok?"met":"")+'">'+(item.ok?"✓":"○")+" "+item.name+' <span>'+item.points+' pts</span></li>').join("");
  const missing=results.filter(item=>!item.ok).map(item=>item.name.toLowerCase());
  area.querySelector("#city-prompt-status").textContent=score>=85?"Strong, actionable prompt":score>=70?"Good foundation · mission standard met":score>=45?"Partially specified":"Needs clearer instructions";
  area.querySelector("#city-prompt-feedback").textContent=score>=85?"Excellent. Your prompt covers nearly every requirement.":score>=70?"Good work. Your prompt meets the mission standard.":"Not quite yet. Your prompt is missing some important instructions.";
  area.querySelector("#city-prompt-advice").textContent=missing.length?"To strengthen it, add: "+missing.join(", ")+".":"All rubric requirements are present. Review the wording before submitting.";
  area.querySelector("#prompt-ready-status").textContent=score>=70?"Passed: "+score+" / 100. You can complete the district.":"Score: "+score+" / 100 · revise until you reach 70.";
  passed=score>=70;done.disabled=!passed;
 };
 area.querySelector("#city-prompt-grade").onclick=grade;
 draft.addEventListener("input",()=>{passed=false;done.disabled=true;area.querySelector("#prompt-ready-status").textContent="Draft changed. Grade it again when ready.";area.querySelector("#city-prompt-score").textContent="—";area.querySelector("#city-prompt-meter").style.width="0%";area.querySelector("#city-prompt-status").textContent="Prompt changed · run tests again";area.querySelector("#city-prompt-feedback").textContent="Your prompt has changed. Grade it again to see updated results.";});
 area.querySelector("#city-copy-prompt").onclick=async()=>{if(!draft.value.trim()){area.querySelector("#city-copy-status").textContent="Write your prompt first.";return}try{await navigator.clipboard.writeText(draft.value);area.querySelector("#city-copy-status").textContent="Prompt copied."}catch(e){area.querySelector("#city-copy-status").textContent="Select your prompt and copy it."}};
 done.onclick=()=>{if(!passed)return;award("city-prompt","Prompt Plaza completed",20);done.disabled=true;done.textContent="District cleared ✓";area.querySelector("#prompt-ready-status").textContent="Prompt Plaza cleared. Your prompt met the assignment rubric.";};
 area.scrollIntoView({behavior:"smooth",block:"start"});
}
function openEthicsWorkshop(area){
 area.classList.remove("hidden");
 area.innerHTML='<div class="district-run-head"><div><span class="mini-label">ETHICS AVENUE / RESPONSIBLE DESIGN SIMULATOR</span><h2>Set the rules before launch.</h2><p>You are configuring an AI tool that recommends school resources. Balance privacy, human oversight, fairness testing, and student choice.</p></div><div class="district-run-score"><b id="ethics-score">80</b><small>DESIGN SCORE / 100</small></div></div><div class="ethics-workshop-grid"><div class="ethics-workshop-controls"><label>Personal data collected <input id="ethics-data" type="range" min="0" max="100" value="30"><output id="ethics-data-value">30%</output><small>Lower collection means less unnecessary personal information.</small></label><label>Human review frequency <input id="ethics-review" type="range" min="0" max="100" value="70"><output id="ethics-review-value">70%</output><small>More oversight helps catch errors before they affect students.</small></label><label class="ethics-toggle"><input id="ethics-audit" type="checkbox" checked> Test for unfair outcomes across groups</label><label class="ethics-toggle"><input id="ethics-optout" type="checkbox" checked> Let students opt out and control their data</label></div><div class="ethics-score-panel"><span class="mini-label">RESPONSIBLE DESIGN CHECK</span><strong id="ethics-score-large">80 / 100</strong><div class="ethics-score-track"><i id="ethics-meter"></i></div><p id="ethics-feedback">Good safeguards are in place. Keep data collection limited and maintain human oversight.</p><ul><li>Collect only what is needed.</li><li>Keep a person accountable.</li><li>Test for uneven outcomes.</li><li>Give users meaningful choices.</li></ul></div></div><div class="ethics-workshop-actions"><span id="ethics-ready-status">Adjust the design and review its safeguards.</span><button type="button" class="button button-primary" id="ethics-complete" disabled>Complete ethics review ↗</button></div>';
 const data=area.querySelector("#ethics-data"),review=area.querySelector("#ethics-review"),audit=area.querySelector("#ethics-audit"),optout=area.querySelector("#ethics-optout"),done=area.querySelector("#ethics-complete");let changed=false;
 const update=()=>{const d=+data.value,r=+review.value,score=Math.round((100-d)*.35+r*.25+(audit.checked?20:0)+(optout.checked?20:0));area.querySelector("#ethics-score").textContent=score;area.querySelector("#ethics-score-large").textContent=score+" / 100";area.querySelector("#ethics-data-value").textContent=d+"%";area.querySelector("#ethics-review-value").textContent=r+"%";area.querySelector("#ethics-meter").style.width=score+"%";area.querySelector("#ethics-feedback").textContent=score>=80?"Strong safeguards. Keep monitoring outcomes after launch.":score>=65?"Some safeguards are in place, but improve the design before launch.":"High risk. Reduce unnecessary data and strengthen oversight and user choice.";done.disabled=!changed||score<70;area.querySelector("#ethics-ready-status").textContent=done.disabled?"Improve the safeguards and change at least one setting to complete the review.":"The design meets the minimum review standard. You can complete the mission.";};
 [data,review,audit,optout].forEach(el=>el.addEventListener("input",()=>{changed=true;update()}));
 done.onclick=()=>{award("city-ethics","Ethics Avenue completed",20);done.disabled=true;done.textContent="Ethics review complete ✓";area.querySelector("#ethics-ready-status").textContent="Review complete. Continue monitoring the tool after launch.";};
 update();area.scrollIntoView({behavior:"smooth",block:"start"});
}
function openModelReliabilityWorkshop(area){
 area.classList.remove("hidden");
 const cases=[
  {title:"The sunny-day camera",story:"A parking camera was tested using hundreds of bright daytime photos. After launch, it struggles to read plates at night and in heavy rain.",question:"What should the team do before trusting the camera in more places?",choices:["Test it with varied lighting and weather, then report how it performs in each condition","Add more bright daytime photos because that is where it already works","Use its daytime score as proof it works at night"],correct:0,why:"A system should be tested in the conditions where people will actually use it. A strong score in one setting does not prove it works everywhere."},
  {title:"The memorizing model",story:"A study app answers almost every question in its practice set correctly, but makes many mistakes on new questions about the same topic.",question:"What is the most likely explanation?",choices:["It has learned a useful rule that always works","It may have memorized familiar examples instead of learning a pattern that transfers","The new questions should be removed from the test"],correct:1,why:"A model that memorizes practice examples may perform poorly on new ones. Testing with unseen examples checks whether it learned a pattern that generalizes."},
  {title:"The repeated test photos",story:"A team reports 98% accuracy. Later, they discover that some photos in the test set were also included in the examples used for training.",question:"Why does this make the score less trustworthy?",choices:["The test may be too easy because the model has already seen some of the answers","The test set contains too many different examples","The model should be judged only by its training score"],correct:0,why:"A fair test uses examples the model did not train on. Repeated examples can make performance look better than it really is."},
  {title:"The uneven results",story:"A voice tool works well for most speakers but often misunderstands people with certain accents.",question:"What should the team check next?",choices:["Only the overall accuracy number","Whether the tool can respond faster","How well it works for different speakers, and whether more representative examples are needed"],correct:2,why:"An average score can hide groups who experience more errors. Teams should examine results across relevant users and improve the data and testing."}
 ];
 let step=0,score=0,answered=false;
 const render=()=>{
  const item=cases[step],options=item.choices.map((value,index)=>({value,index})).sort(()=>Math.random()-.5);
  answered=false;
  area.innerHTML='<div class="district-run-head"><div><span class="mini-label">MODEL CHECKPOINT / CASE '+(step+1)+' OF 4</span><h2>Does the model really work?</h2><p>Look at what happened, choose the strongest next step, and read why.</p></div><div class="district-run-score"><b>'+score+'</b><small>OF 4 CORRECT</small></div></div><div class="district-progress">'+cases.map((_,i)=>'<i class="'+(i<step?'passed':i===step?'current':'')+'"></i>').join('')+'</div><div class="district-question"><span class="mini-label">'+item.title.toUpperCase()+'</span><p>'+item.story+'</p><h3>'+item.question+'</h3><div class="answer-list">'+options.map((option,i)=>'<button type="button" class="answer-option" data-reliability-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+option.value+'</button>').join('')+'</div><div id="reliability-feedback" aria-live="polite"></div><button type="button" class="button button-primary hidden" id="reliability-next">'+(step===3?'View results':'Next case →')+'</button></div>';
  area.querySelectorAll("[data-reliability-answer]").forEach(button=>button.onclick=()=>{
   if(answered)return;answered=true;
   const selected=options[Number(button.dataset.reliabilityAnswer)],correct=selected.index===item.correct;
   if(correct)score++;
   area.querySelectorAll("[data-reliability-answer]").forEach(option=>{option.disabled=true;if(options[Number(option.dataset.reliabilityAnswer)].index===item.correct)option.classList.add("correct");else if(option===button)option.classList.add("incorrect")});
   area.querySelector("#reliability-feedback").innerHTML='<p class="feedback">'+(correct?'Good call. ':'Not quite. ')+item.why+'</p>';
   area.querySelector("#reliability-next").classList.remove("hidden");
  });
  area.querySelector("#reliability-next").onclick=()=>{
   if(step<3){step++;render();return;}
   const passed=score>=3||!!progress.completed["city-tower"];
   area.innerHTML='<span class="mini-label">MODEL CHECKPOINT / '+(passed?'PASSED':'TRY AGAIN')+'</span><h2>'+score+' out of 4 cases solved.</h2><p>'+(passed?'You checked how a model handles new examples, repeated data, and different people. You can replay this challenge whenever you like.':'You need 3 correct answers to pass. Read the explanations, then try the cases again.')+'</p><button type="button" class="button button-primary" id="reliability-replay">Try again</button><button type="button" class="button button-outline" id="reliability-return">Return to city map</button>';
   if(passed)award("city-tower","Model Checkpoint completed",25);
   area.querySelector("#reliability-replay").onclick=()=>{step=0;score=0;render()};
   area.querySelector("#reliability-return").onclick=()=>{area.classList.add("hidden");document.querySelector(".city-map-shell").scrollIntoView({behavior:"smooth"})};
  };
 };
 render();area.scrollIntoView({behavior:"smooth",block:"start"});
}

function openDistrict(id){
 if(id==="central"){openLaunchReview();return;}
 if(id==="data"){openDataWorkshop();return;}
 if(id==="prompt"){openPromptWorkshop(document.querySelector("#city-challenge"));return;}
 if(id==="ethics"){openEthicsWorkshop(document.querySelector("#city-challenge"));return;}
 if(id==="tower"){openModelReliabilityWorkshop(document.querySelector("#city-challenge"));return;}
 const campaign=cityCampaigns[id];if(!campaign)return;
 const area=document.querySelector("#city-challenge");area.classList.remove("hidden");
 let step=0,correctCount=0,locked=false;
 // Shuffle answer positions once per run so the correct choice is not always A.
 const answerOrders=campaign.tests.map(test=>{const options=test[1].map((answer,index)=>({answer,index}));for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}return options;});
 const render=()=>{
  locked=false;const test=campaign.tests[step],options=answerOrders[step];
  area.innerHTML='<div class="district-run-head"><div><span class="mini-label">FIELD TEST '+String(step+1).padStart(2,"0")+' / 05</span><h2>'+campaign.title+'</h2></div><div class="district-run-score"><b>'+correctCount+'</b><small>OF 5 CORRECT</small></div></div><div class="district-progress">'+campaign.tests.map((_,i)=>'<i class="'+(i<step?"passed":i===step?"current":"")+'"></i>').join("")+'</div><div class="district-question"><span class="mini-label">TEST '+String(step+1).padStart(2,"0")+'</span><h3>'+test[0]+'</h3><div class="answer-list">'+options.map((option,i)=>'<button type="button" class="answer-option" data-field-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+option.answer+'</button>').join("")+'</div><div id="field-feedback" aria-live="polite"></div><button type="button" class="button button-primary hidden" id="field-next">Next field test →</button></div>';
  area.querySelectorAll("[data-field-answer]").forEach(button=>button.onclick=()=>{
   if(locked)return;locked=true;const isCorrect=options[Number(button.dataset.fieldAnswer)].index===test[2];
   area.querySelectorAll("[data-field-answer]").forEach(b=>{b.disabled=true;if(options[Number(b.dataset.fieldAnswer)].index===test[2])b.classList.add("correct");else if(b===button)b.classList.add("incorrect")});
   if(isCorrect)correctCount++;
   area.querySelector("#field-feedback").innerHTML='<p class="feedback">'+(isCorrect?"Field test cleared. ":"Review the evidence. ")+test[3]+'</p>';
   const next=area.querySelector("#field-next");next.classList.remove("hidden");next.textContent=step===4?"Complete district →":"Continue to next test →";
  });
  area.querySelector("#field-next").onclick=()=>{
   if(step<4){step++;render();return;}
   const cleared=correctCount>=3||!!progress.completed["city-"+id];
   area.innerHTML='<span class="mini-label">DISTRICT REPORT / '+(cleared?"CLEARED":"RETRY REQUIRED")+'</span><h2>'+campaign.title+'</h2><div class="district-finish-score"><b>'+correctCount+' / 5</b><span>CORRECT ANSWERS · '+(cleared?"PASS":"3 REQUIRED TO PASS")+'</span></div><p>'+(cleared?"District standard met. You can move on, or replay to improve your score.":"You need at least three correct answers to clear this district. Review the explanations and try again.")+'</p><button type="button" class="button button-primary" id="district-finish">Return to city map ↗</button><button type="button" class="button button-outline" id="district-replay">'+(cleared?"Replay district":"Try again")+'</button>';
   if(cleared&&!progress.completed["city-"+id])award("city-"+id,campaign.title+" completed",20);
   cityUnlocks();
   area.querySelector("#district-finish").onclick=()=>{area.classList.add("hidden");document.querySelector(".city-map-shell").scrollIntoView({behavior:"smooth"})};
   area.querySelector("#district-replay").onclick=()=>{step=0;correctCount=0;render()};
  };
 };
 render();area.scrollIntoView({behavior:"smooth"});
}


/* Experiment 02: adjust a model's decision settings in its own workspace. */
function openModelTuner(){
 const area=document.querySelector("#lab-workspace");if(!area)return;
 area.classList.remove("hidden");
 let color=60,shape=40,examplesToCompare=3;
 const examples=[
  {color:"red",shape:"round",type:"apple"},{color:"green",shape:"round",type:"apple"},
  {color:"red",shape:"oval",type:"apple"},{color:"orange",shape:"round",type:"orange"},
  {color:"orange",shape:"oval",type:"orange"},{color:"yellow",shape:"round",type:"apple"}
 ];
 area.innerHTML='<div class="model-playground tuner-workspace"><div class="district-run-head"><div><span class="mini-label">MODEL TUNER</span><h2>Teach the model what matters.</h2><p>A model can compare a new item with examples it has already seen. Choose which details matter most, then test different fruit and see how its guess changes.</p></div><div class="district-run-score"><b id="tuner-prediction">APPLE</b><small>MODEL GUESS</small></div></div><div class="prompt-assignment"><strong>How this experiment works</strong><p>The model looks at the examples below that are most similar to your test fruit. Those examples help it make a guess. You do not need to know any special machine-learning terms—just experiment with the settings.</p></div><div class="tuner-layout"><div class="playground-controls"><label>How much should color matter? <strong id="tuner-color-value">60%</strong><input id="tuner-color-weight" type="range" min="0" max="100" value="60" step="10"><small>Move right to make color a stronger clue.</small></label><label>How much should shape matter? <strong id="tuner-shape-value">40%</strong><input id="tuner-shape-weight" type="range" min="0" max="100" value="40" step="10"><small>Move right to make shape a stronger clue.</small></label><label>How many examples should the model compare? <strong id="tuner-neighbors-value">3</strong><input id="tuner-neighbors" type="range" min="1" max="5" value="3"><small>Using more examples can change the model’s guess.</small></label><label>Choose a test fruit color<select id="tuner-color"><option value="red">Red</option><option value="green">Green</option><option value="orange">Orange</option><option value="yellow">Yellow</option></select></label><label>Choose a test fruit shape<select id="tuner-shape"><option value="round">Round</option><option value="oval">Oval</option></select></label></div><div class="tuner-result"><span class="mini-label">LIVE MODEL GUESS</span><strong id="tuner-prediction-copy">APPLE</strong><b id="tuner-votes">2 examples suggest apple · 1 suggests orange</b><p id="tuner-explanation">Change a setting to see how the model responds.</p><div class="tuner-note">This is a small classroom simulation with five labeled examples. Real AI models use much larger datasets and more complex methods.</div></div></div></div>';
 const colorInput=area.querySelector("#tuner-color-weight"),shapeInput=area.querySelector("#tuner-shape-weight"),countInput=area.querySelector("#tuner-neighbors");
 const update=()=>{
  const fruit={color:area.querySelector("#tuner-color").value,shape:area.querySelector("#tuner-shape").value};
  const ranked=examples.map(item=>({...item,distance:(item.color===fruit.color?0:color/100)+(item.shape===fruit.shape?0:shape/100)})).sort((a,b)=>a.distance-b.distance).slice(0,examplesToCompare);
  const votes={apple:0,orange:0};ranked.forEach(item=>votes[item.type]++);
  const prediction=votes.apple===votes.orange?ranked[0].type:votes.apple>votes.orange?"apple":"orange";
  area.querySelector("#tuner-prediction").textContent=prediction.toUpperCase();
  area.querySelector("#tuner-prediction-copy").textContent=prediction.toUpperCase();
  area.querySelector("#tuner-votes").textContent=votes.apple+" examples suggest apple · "+votes.orange+" suggest orange";
  area.querySelector("#tuner-explanation").textContent="The model compared "+examplesToCompare+" examples. Color influenced its guess by "+color+"%, while shape influenced it by "+shape+"%. Try changing one setting at a time and notice whether the guess changes.";
  area.querySelector("#tuner-color-value").textContent=color+"%";
  area.querySelector("#tuner-shape-value").textContent=shape+"%";
  area.querySelector("#tuner-neighbors-value").textContent=examplesToCompare;
 };
 colorInput.oninput=()=>{color=+colorInput.value;update()};
 shapeInput.oninput=()=>{shape=+shapeInput.value;update()};
 countInput.oninput=()=>{examplesToCompare=+countInput.value;update()};
 ["#tuner-color","#tuner-shape"].forEach(id=>area.querySelector(id).onchange=update);
 update();area.scrollIntoView({behavior:"smooth",block:"start"});
}

/* Data Detective: inspect dataset quality before trusting a model. */
if(!achievementCatalog.some(item=>item[0]==="Data Detective")){
  achievementCatalog.push(["Data Detective","Complete a training-data quality audit","▦","data-detective"]);
}
function openDataDetective(){
  const area=document.querySelector("#lab-workspace");
  if(!area)return;
  area.classList.remove("hidden");
  const cases=[
    {title:"The missing measurements",detail:"A health dataset has 240 records. In 38 records, the age field is blank. The model will use age as an input.",question:"What should the team investigate first?",options:["How to handle missing age values and whether the missingness creates a pattern","Whether the spreadsheet has a colorful title row","Whether the file was saved on a Monday"],correct:0,why:"Missing values can reduce usable information or create bias if they are more common for certain people. Investigate the pattern before choosing a treatment."},
    {title:"The mixed-up labels",detail:"A photo dataset contains 500 images labeled 'cat'. A review finds that 42 of them clearly show dogs.",question:"What is the main data-quality problem?",options:["The images have different file sizes","Some examples have incorrect labels","The dataset has too many columns"],correct:1,why:"Incorrect labels teach the model the wrong relationship. Correct or remove mislabeled examples, then check the rest of the dataset."},
    {title:"The repeated records",detail:"A dataset has 1,000 rows, but 180 rows are exact copies of other records.",question:"Why should the team inspect these duplicates?",options:["Duplicates always make a model more accurate","They may give repeated examples too much influence and distort evaluation","They automatically make the dataset private"],correct:1,why:"Repeated records can overrepresent certain examples. Duplicates can also leak into both training and test sets, making evaluation misleading."},
    {title:"The narrow sample",detail:"A voice assistant was tested using recordings from one room, one microphone type, and speakers with similar accents. It will be used in many environments.",question:"What is the biggest concern?",options:["The test set may not represent real users and conditions","The dataset should use a smaller font","The model has too many audio files"],correct:0,why:"A narrow sample may hide performance problems in other environments or for other speakers. Gather representative data and evaluate across relevant conditions."}
  ];
  let step=0,score=0,answered=false;
  const render=()=>{
    const item=shuffleQuestionOptions(cases[step],"options");answered=false;
    area.innerHTML='<span class="mini-label">EXPERIMENT 02 / DATA DETECTIVE</span><div class="district-run-head"><div><h2>Audit the evidence.</h2><p>Read each dataset report and identify the most important quality concern.</p></div><div class="district-run-score"><b>'+score+'</b><small>OF 4 CORRECT</small></div></div><div class="district-progress">'+cases.map((_,i)=>'<i class="'+(i<step?'passed':i===step?'current':'')+'"></i>').join('')+'</div><div class="district-question"><span class="mini-label">CASE '+String(step+1).padStart(2,'0')+' / 04 · '+item.title.toUpperCase()+'</span><p>'+item.detail+'</p><h3>'+item.question+'</h3><div class="answer-list">'+item.options.map((option,i)=>'<button type="button" class="answer-option" data-data-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+option+'</button>').join('')+'</div><div id="data-feedback" aria-live="polite"></div><button type="button" class="button button-primary hidden" id="data-next">Next case →</button></div><p class="neuron-note">A data audit is not just cleaning a spreadsheet. It checks whether examples are accurate, representative, and suitable for the question being asked.</p>';
    area.querySelectorAll('[data-data-answer]').forEach(button=>button.onclick=()=>{
      if(answered)return;answered=true;
      const chosen=Number(button.dataset.dataAnswer),correct=chosen===item.correct;
      if(correct)score++;
      area.querySelectorAll('[data-data-answer]').forEach(option=>{option.disabled=true;if(Number(option.dataset.dataAnswer)===item.correct)option.classList.add('correct');else if(option===button)option.classList.add('incorrect')});
      area.querySelector('#data-feedback').innerHTML='<p class="feedback">'+(correct?'Good catch. ':'Look closer. ')+item.why+'</p>';
      const next=area.querySelector('#data-next');next.classList.remove('hidden');next.textContent=step===3?'View audit report →':'Next case →';
    });
    area.querySelector('#data-next').onclick=()=>{
      if(step<3){step++;render();return;}
      const passed=score>=3;
      area.innerHTML='<span class="mini-label">DATA AUDIT / '+(passed?'PASSED':'REVIEW REQUIRED')+'</span><h2>'+score+' / 4 concerns identified</h2><p>'+(passed?'You spotted the major data-quality risks. Good datasets need accurate labels, appropriate handling of missing values, duplicate checks, and representative examples.':'You need at least three correct answers to pass this audit. Review the case notes and try again.')+'</p><div class="city-score-grid"><div><b>'+score+'</b><small>CASES CORRECT</small></div><div><b>3 / 4</b><small>PASS STANDARD</small></div><div><b>'+(passed?'30 XP':'0 XP')+'</b><small>FIRST-CLEAR REWARD</small></div></div><button type="button" class="button button-primary" id="data-retry">'+(passed?'Audit again':'Retry the audit')+'</button>';
      if(passed)award('data-detective','Data Detective audit completed',30);
      area.querySelector('#data-retry').onclick=()=>{step=0;score=0;render()};
    };
  };
  render();area.scrollIntoView({behavior:'smooth'});
}
const dataDetectiveButton=document.querySelector('#open-data-detective');
if(dataDetectiveButton)dataDetectiveButton.addEventListener('click',openDataDetective);
