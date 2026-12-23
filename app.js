const STORAGE_KEY = "ai-academy-progress-v1";
const progressSchemaVersion = 2;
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
const badges=[["Pattern Spotter","Complete How AI Learns","◈","fundamentals"],["Prompt Pro","Complete Ask Better Questions","⌘","tools"],["Responsible Thinker","Complete Use AI Responsibly","◎","ethics"],["Model Trainer","Train the fruit classifier","▦","trainer"],["Prompt Architect","Build a complete prompt","✳","forge"],["Fairness Investigator","Complete a bias investigation","◉","bias"]];
const achievementCatalog = badges;
let progress=loadProgress();let currentLesson="fundamentals";let questionIndex=0;let toastTimer;
function freshProgress(){return{schemaVersion:progressSchemaVersion,xp:0,completed:{},badges:[],history:[],bestClassifier:0,bestCityRun:0,missions:{}}}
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
 const lesson=lessonContent[currentLesson],question=lesson.questions[questionIndex];
 const questionArea=document.querySelector("#lesson-question"),feedback=document.querySelector("#lesson-feedback"),next=document.querySelector("#next-lesson-question"),finish=document.querySelector("#finish-lesson");
 document.querySelector("#lesson-quiz-count").textContent="Question "+(questionIndex+1)+" of "+lesson.questions.length;
 document.querySelector("#lesson-quiz-score").textContent=questionIndex+" / "+lesson.questions.length+" CORRECT";
 document.querySelectorAll("#lesson-quiz-track i").forEach((step,index)=>step.classList.toggle("passed",index<questionIndex));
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
  document.querySelectorAll("#lesson-quiz-track i")[questionIndex].classList.add("passed");
  if(questionIndex===lessonContent[currentLesson].questions.length-1){finish.disabled=false;feedback.innerHTML+='<p class="feedback">Chapter check complete. You answered all three questions correctly.</p>';}
  else{next.classList.remove("hidden");next.onclick=()=>{questionIndex++;renderLessonQuestion()};}
 }else{
  options.forEach(button=>button.disabled=true);
  feedback.innerHTML='<p class="feedback">Not quite. '+question.explain+'</p><button type="button" class="button button-outline" id="retry-lesson-question">Try this question again</button>';
  document.querySelector("#retry-lesson-question").onclick=renderLessonQuestion;
 }
}
function openForge(){
 const area=document.querySelector("#lab-workspace");area.classList.remove("hidden");
 area.innerHTML='<span class="mini-label">EXPERIMENT 03 / PROMPT FORGE</span><h2>Give your idea better instructions.</h2><p>Build a prompt, then get a live quality score out of 100. The score checks clarity and usefulness—not whether an AI response will be factually correct.</p><div class="forge-grid"><div class="forge-fields"><label>What should the AI do?<textarea id="forge-task" placeholder="Explain how solar panels generate electricity"></textarea></label><label>Context<textarea id="forge-context" placeholder="This is for a school science presentation; I already understand basic electricity"></textarea></label><label>Who is the audience?<select id="forge-audience"><option value="">Choose an audience</option><option>Middle school students</option><option>High school students</option><option>General audience</option><option>Technical professionals</option></select></label><label>Preferred format<select id="forge-format"><option value="">Choose a format</option><option>Five simple steps</option><option>Bullet-point summary</option><option>Comparison table</option><option>Short explanation</option></select></label><label>Any constraints?<input id="forge-constraints" placeholder="Use simple language, include one example, stay under 300 words"></label></div><div class="forge-preview"><span class="mini-label">LIVE PROMPT PREVIEW</span><pre id="forge-preview">Your prompt will appear here as you build it.</pre><div class="forge-score-ring"><strong id="forge-score">0</strong><span>/ 100</span></div><div class="quality-meter"><span id="quality-fill"></span></div><b id="quality-label">Not scored yet</b><p id="quality-feedback">Add a task to begin your prompt review.</p><ul class="forge-checklist" id="forge-checklist"></ul><button type="button" class="button button-primary" id="complete-forge" disabled>Save prompt · earn 20 XP</button></div></div>';
 const fields=["forge-task","forge-context","forge-audience","forge-format","forge-constraints"];
 const labels=["Task","Context","Audience","Format","Constraints"];
 const update=()=>{
  const values=fields.map(id=>document.getElementById(id).value.trim());
  const task=values[0],context=values[1],audience=values[2],format=values[3],constraints=values[4];
  const points=[task.length>=25?25:task.length>=10?18:task.length>=4?10:0,context.length>=35?20:context.length>=12?12:context?5:0,audience?15:0,format?15:0,constraints.length>=25?15:constraints.length>=8?9:constraints?3:0];
  const specificity=/\b(who|what|when|where|why|how|include|compare|explain|calculate|create|list|analy[sz]e|evaluate|describe)\b/i.test(task)?10:0;
  const score=Math.min(100,points.reduce((a,b)=>a+b,0)+specificity);
  const parts=values.map((v,i)=>v?labels[i]+": "+v:"").filter(Boolean);
  document.querySelector("#forge-preview").textContent=parts.length?parts.join("\n\n"):"Your prompt will appear here as you build it.";
  document.querySelector("#forge-score").textContent=score;
  document.querySelector("#quality-fill").style.width=score+"%";
  document.querySelector("#quality-label").textContent=score>=85?"Excellent prompt":score>=70?"Strong prompt":score>=45?"Getting clearer":"Needs more detail";
  const tips=[];if(task.length<25)tips.push("Make the task more specific (what should the AI produce?)");if(context.length<35)tips.push("Add useful background, goal, or limits.");if(!audience)tips.push("Choose who the response is for.");if(!format)tips.push("Choose the structure you want.");if(constraints.length<25)tips.push("Add a constraint, example, or quality requirement.");if(!specificity)tips.push("Use a clear action verb such as explain, compare, or create.");
  document.querySelector("#quality-feedback").textContent=score>=85?"Clear direction and useful constraints. Still verify factual claims in the final response.":tips.length?tips[0]:"Good structure. Add detail to improve precision.";
  document.querySelector("#forge-checklist").innerHTML=labels.map((label,i)=>'<li class="'+(points[i]>0?"met":"")+'">'+(points[i]>0?"✓":"○")+" "+label+"</li>").join("")+'<li class="'+(specificity?"met":"")+'">'+(specificity?"✓":"○")+" Specific action verb</li>";
  document.querySelector("#complete-forge").disabled=score<70;
  return score;
 };
 fields.forEach(id=>document.getElementById(id).addEventListener("input",update));
 document.querySelector("#complete-forge").onclick=()=>{if(update()<70)return;award("forge","Prompt Forge challenge",20);document.querySelector("#complete-forge").textContent="Prompt saved ✓";document.querySelector("#complete-forge").disabled=true};
 update();area.scrollIntoView({behavior:"smooth"})
}
const menuButton=document.querySelector("#menu-toggle"),mainNav=document.querySelector("#main-nav");
function closeNavigation(){mainNav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Menu");menuButton.textContent="☰ Menu"}
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",closeNavigation));
document.querySelector("#start-assessment")?.addEventListener("click", startAssessment);
document.querySelector("#start-city-run")?.addEventListener("click", runCityGame);
menuButton.onclick=()=>{const opening=!mainNav.classList.contains("open");mainNav.classList.toggle("open",opening);menuButton.setAttribute("aria-expanded",String(opening));menuButton.setAttribute("aria-label",opening?"Close":"Menu");menuButton.textContent=opening?"× Close":"☰ Menu"};
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeNavigation()});
window.addEventListener("hashchange",navigate);document.querySelectorAll(".lesson-start").forEach(button=>button.addEventListener("click",()=>openLesson(button.dataset.lesson)));document.querySelector("#back-explore").onclick=()=>location.hash="explore";document.querySelector("#open-trainer").onclick=openTrainer;document.querySelector("#open-forge").onclick=openForge;document.querySelector("#open-bias").onclick=openBias;document.querySelector("#open-neural").onclick=openNeural;document.querySelector("#open-model-tuner").onclick=openModelTuner;// District buttons are bound once after all mission handlers are defined.
let factIndex=-1;document.querySelector("#new-fact").addEventListener("click",()=>{const panel=document.querySelector(".discovery-panel");const copy=panel.querySelector("p");factIndex=(factIndex+1)%facts.length;copy.textContent=facts[factIndex];panel.querySelector(".live-tag").textContent="FIELD NOTE "+String(factIndex+2).padStart(3,"0");panel.querySelector("h2").textContent="A new pattern to think about.";panel.classList.add("fact-updated");});document.querySelector("#export-data").onclick=()=>{const blob=new Blob([JSON.stringify(progress,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="ai-academy-progress.json";link.click();URL.revokeObjectURL(url)};document.querySelector("#reset-data").onclick=()=>{if(confirm("Reset all AI Academy progress saved in this browser? This cannot be undone.")){progress=freshProgress();saveProgress();showToast("Progress reset.")}};navigate();

/* Interactive AI Lab experiments: classifier training and fairness investigation. */
function openTrainer(){
 const area=document.querySelector("#lab-workspace");area.classList.remove("hidden");
 area.innerHTML='<span class="mini-label">EXPERIMENT 01 / CLASSIFIER TRAINING</span><h2>Teach the model to recognize fruit.</h2><p>Build a labeled dataset, train a nearest-example classifier, and evaluate it on separate examples. This is a transparent learning simulation, not a commercial AI model.</p><div class="lab-metrics"><div><span>TRAINING EXAMPLES</span><b id="training-count">6</b></div><div><span>MODEL STATUS</span><b id="model-status">Not trained</b></div><div><span>TEST ACCURACY</span><b id="test-accuracy">—</b></div></div><div class="trainer-grid"><div><div class="workspace-subhead"><h3>Training dataset</h3><span class="mini-label">EDIT EXAMPLES</span></div><div id="training-examples" class="example-list"></div><button type="button" class="button button-outline" id="add-example">+ Add example</button><div class="dataset-note">These examples are used to train the model. The test set below stays separate.</div></div><div class="trainer-result"><span class="mini-label">MODEL METHOD</span><strong>Nearest examples</strong><p>The model compares a new fruit&#39;s color and shape with the training examples. The closest three examples vote on its label.</p><button type="button" class="button button-primary" id="train-classifier">Train model</button><div class="test-controls"><h3>Try a new fruit</h3><label for="fruit-color">Color</label><select id="fruit-color"><option value="red">Red</option><option value="orange">Orange</option><option value="green">Green</option></select><label for="fruit-shape">Shape</label><select id="fruit-shape"><option value="round">Round</option><option value="oval">Oval</option></select><button type="button" class="button button-outline" id="test-model">Predict fruit</button><p id="test-result" aria-live="polite"></p></div></div></div><div class="test-bench"><div class="workspace-subhead"><h3>Test on unseen examples</h3><button type="button" class="button button-outline" id="run-test-set">Run test set</button></div><p>Four held-out examples have known labels. The accuracy below is calculated from the model&#39;s actual predictions.</p><div id="test-set-results"><p class="muted">Train the model, then run the test set.</p></div></div>';
 let examples=[{color:"red",shape:"round",type:"apple"},{color:"green",shape:"round",type:"apple"},{color:"red",shape:"oval",type:"apple"},{color:"orange",shape:"round",type:"orange"},{color:"orange",shape:"oval",type:"orange"},{color:"orange",shape:"round",type:"orange"}];
 const testSet=[{color:"red",shape:"round",type:"apple"},{color:"green",shape:"oval",type:"apple"},{color:"orange",shape:"round",type:"orange"},{color:"orange",shape:"oval",type:"orange"}];let trained=false;
 const distance=(a,b)=>(a.color===b.color?0:Number(document.querySelector("#color-weight").value)/100)+(a.shape===b.shape?0:Number(document.querySelector("#shape-weight").value)/100);
 const predict=fruit=>{const nearest=[...examples].sort((a,b)=>distance(a,fruit)-distance(b,fruit)).slice(0,Number(document.querySelector("#neighbor-count").value));const votes={apple:0,orange:0};nearest.forEach((e,i)=>votes[e.type]+=1/(i+1));return votes.apple===votes.orange?nearest[0].type:(votes.apple>votes.orange?"apple":"orange")};
 const markChanged=()=>{trained=false;document.querySelector("#model-status").textContent="Needs training";document.querySelector("#test-accuracy").textContent="—";document.querySelector("#test-set-results").innerHTML='<p class="muted">Dataset changed. Train the model again before testing.</p>'};
 const draw=()=>{document.querySelector("#training-count").textContent=examples.length;document.querySelector("#training-examples").innerHTML=examples.map((e,i)=>'<div class="example-row"><span>Example '+(i+1)+'</span><select data-row="'+i+'" data-field="color" aria-label="Example '+(i+1)+' color"><option value="red" '+(e.color==="red"?"selected":"")+'>Red</option><option value="green" '+(e.color==="green"?"selected":"")+'>Green</option><option value="orange" '+(e.color==="orange"?"selected":"")+'>Orange</option></select><select data-row="'+i+'" data-field="shape" aria-label="Example '+(i+1)+' shape"><option value="round" '+(e.shape==="round"?"selected":"")+'>Round</option><option value="oval" '+(e.shape==="oval"?"selected":"")+'>Oval</option></select><select data-row="'+i+'" data-field="type" aria-label="Example '+(i+1)+' label"><option value="apple" '+(e.type==="apple"?"selected":"")+'>Apple</option><option value="orange" '+(e.type==="orange"?"selected":"")+'>Orange</option></select><button type="button" data-remove="'+i+'" aria-label="Remove example '+(i+1)+'">×</button></div>').join("");document.querySelectorAll("[data-row]").forEach(s=>s.onchange=()=>{examples[Number(s.dataset.row)][s.dataset.field]=s.value;markChanged()});document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{if(examples.length<=2){showToast("Keep at least two training examples.");return}examples.splice(Number(b.dataset.remove),1);markChanged();draw()})};
 const updateWeights=()=>{const c=document.querySelector("#color-weight").value,h=document.querySelector("#shape-weight").value,n=document.querySelector("#neighbor-count").value;document.querySelector("#color-weight-value").textContent=c+"%";document.querySelector("#shape-weight-value").textContent=h+"%";document.querySelector("#neighbor-value").textContent=n;document.querySelector("#playground-settings").textContent="Color "+c+" · Shape "+h+" · "+n+" neighbors";document.querySelector("#playground-explanation").textContent=(!+c&&!+h)?"Both features are ignored.":!+c?"Color is ignored; shape alone affects distance.":!+h?"Shape is ignored; color alone affects distance.":"Both features affect distance. Higher weights have more influence."};["#color-weight","#shape-weight","#neighbor-count"].forEach(id=>document.querySelector(id).addEventListener("input",updateWeights));updateWeights();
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
 ];let caseIndex=0,solved=0;
 const render=()=>{const item=cases[caseIndex];area.innerHTML='<div class="bias-case-top"><span class="mini-label">EXPERIMENT 04 / BIAS DETECTIVE</span><span class="case-count">CASE '+(caseIndex+1)+' OF '+cases.length+'</span></div><div class="case-progress">'+cases.map((x,i)=>'<span class="'+(i<caseIndex?"passed":i===caseIndex?"current":"")+'"></span>').join("")+'</div><h2>'+item.title+'</h2><p>'+item.system+'</p><div class="case-evidence">'+item.evidence.map((e,i)=>'<div><span class="mini-label">EVIDENCE '+String.fromCharCode(65+i)+'</span><h3>'+e[0]+'</h3><p>'+e[1]+'</p></div>').join("")+'</div><h3>'+item.question+'</h3><div class="answer-list">'+item.choices.map((v,i)=>'<button type="button" class="answer-option" data-case="'+i+'">'+String.fromCharCode(65+i)+'. '+v+'</button>').join("")+'</div><div id="bias-feedback"></div><button type="button" class="button button-primary" id="bias-next" disabled>'+(caseIndex===cases.length-1?"Finish investigation":"Next case →")+'</button>';
 document.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-case]").forEach(x=>x.disabled=true);const right=Number(b.dataset.case)===item.correct;if(right)solved++;b.classList.add(right?"correct":"incorrect");document.querySelector("#bias-feedback").innerHTML='<p class="feedback">'+(right?"Evidence correctly identified. ":"Not quite. ")+item.why+'<br><br><b>Responsible response:</b> '+item.action+'</p>';document.querySelector("#bias-next").disabled=false});
 document.querySelector("#bias-next").onclick=()=>{if(caseIndex<cases.length-1){caseIndex++;render()}else{area.innerHTML='<span class="mini-label">INVESTIGATION COMPLETE</span><h2>Evidence matters.</h2><p>You identified '+solved+' of '+cases.length+' main concerns. A strong investigation connects evidence to practical safeguards.</p><div class="accuracy-summary"><strong>'+solved+' / '+cases.length+' cases identified</strong><span>Review the evidence and responsible actions to strengthen your reasoning.</span></div><button type="button" class="button button-primary" id="bias-finish">Complete investigation · 30 XP</button>';document.querySelector("#bias-finish").onclick=()=>award("bias","Bias Detective investigation",30)}};
 };render();area.scrollIntoView({behavior:"smooth"});
}

/* Phase 4 and 5: AI City progression, assessment, City Run, and missions. */
const assessmentQuestions=[
["What is the main purpose of machine-learning training?",["To learn patterns from examples","To guarantee perfect answers","To replace all human decisions"],0,"Training helps a model identify patterns that can support predictions on new information."],
["Why should test examples be kept separate from training examples?",["To make the dataset look larger","To check performance on information the model did not train on","To make every prediction correct"],1,"Separate test data gives a more honest check of how a model may perform on unseen examples."],
["Which is an example of generative AI?",["A calculator adding two numbers","A fixed alarm clock","A tool generating a new image from a text description"],2,"Generative AI can create new content such as text, images, or audio."],
["Which prompt is most specific?",["Help me","Explain wind energy in four simple bullet points for a middle-school class","Tell me something"],1,"A clear prompt describes the task, audience, and useful output format."],
["What should you do when an AI answer includes an important factual claim?",["Assume it is true if confidently written","Copy it immediately","Verify it using trustworthy sources"],2,"AI-generated content can be inaccurate, so important claims need checking."],
["What is a useful way to improve a prompt?",["Add relevant context and constraints","Make it as vague as possible","Remove the task"],0,"Relevant context and constraints help communicate what a useful response should contain."],
["What can happen when training data leaves out important groups?",["The model is automatically more accurate","The model may perform less reliably for underrepresented groups","The model no longer needs testing"],1,"Unrepresentative data can contribute to uneven performance and unfair outcomes."],
["What is a responsible way to use personal information with an AI tool?",["Share other people's details without asking","Paste private records into any tool","Avoid sharing sensitive details unless there is a clear, permitted reason"],2,"Protect privacy and only share information when you have permission and understand how it will be handled."],
["Who should remain accountable for important decisions involving AI?",["People and organizations responsible for using the system","The algorithm alone","No one if a computer made the suggestion"],0,"AI can support decisions, but people and organizations remain responsible for their use and consequences."]
];
function startAssessment(){
 const area=document.querySelector("#assessment-workspace");area.classList.remove("hidden");let index=0,score=0,answers=[];
 const answerOrders=assessmentQuestions.map(q=>{const options=q[1].map((answer,originalIndex)=>({answer,originalIndex}));for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}return options;});
 const render=()=>{const q=assessmentQuestions[index],options=answerOrders[index];area.innerHTML='<div class="assessment-top"><span class="mini-label">ACADEMY ASSESSMENT / QUESTION '+(index+1)+' OF 9</span><span class="case-count">'+score+' CORRECT</span></div><div class="case-progress">'+assessmentQuestions.map((x,i)=>'<span class="'+(i<index?"passed":i===index?"current":"")+'"></span>').join("")+'</div><h2>'+q[0]+'</h2><div class="answer-list">'+options.map((option,i)=>'<button type="button" class="answer-option" data-assessment="'+i+'">'+String.fromCharCode(65+i)+'. '+option.answer+'</button>').join("")+'</div><div id="assessment-feedback" aria-live="polite"></div><button type="button" class="button button-primary" id="assessment-next" disabled>'+(index===8?"See results":"Next question →")+'</button>';
 area.querySelectorAll("[data-assessment]").forEach(b=>b.onclick=()=>{area.querySelectorAll("[data-assessment]").forEach(x=>x.disabled=true);const correct=options[Number(b.dataset.assessment)].originalIndex===q[2];if(correct)score++;answers.push(correct);b.classList.add(correct?"correct":"incorrect");area.querySelector("#assessment-feedback").innerHTML='<p class="feedback">'+(correct?"Correct. ":"Review: ")+q[3]+'</p>';area.querySelector("#assessment-next").disabled=false});
 area.querySelector("#assessment-next").onclick=()=>{if(index<8){index++;render()}else finish()};};
 const finish=()=>{const perfect=score===9;area.innerHTML='<span class="mini-label">ASSESSMENT COMPLETE</span><h2>'+score+' / 9 correct</h2><p>'+(perfect?"Perfect score. Excellent work.":"Good effort. Review the explanations and try again to strengthen your understanding.")+'</p><div class="accuracy-summary"><strong>'+Math.round(score/9*100)+'% score</strong><span>'+answers.filter(Boolean).length+' correct answers out of nine</span></div><button type="button" class="button button-primary" id="assessment-retry">Try again</button>';if(perfect&&!progress.completed["assessment-perfect"])award("assessment-perfect","Perfect Academy Assessment",50);if(!progress.completed["assessment-attempted"])award("assessment-attempted","Academy assessment completed",0);document.querySelector("#assessment-retry").onclick=startAssessment};
 render();area.scrollIntoView({behavior:"smooth"});
}
const missionDefinitions=[
{id:"first-steps",title:"First Steps",description:"Complete the How AI Learns chapter.",target:"fundamentals",reward:20},
{id:"better-questions",title:"Better Questions",description:"Build a complete prompt in Prompt Forge.",target:"forge",reward:20},
{id:"train-model",title:"Train the Model",description:"Run your first classifier training experiment.",target:"trainer",reward:30},
{id:"fairness-investigator",title:"Fairness Investigator",description:"Complete the Bias Detective investigation.",target:"bias",reward:30},
{id:"city-explorer",title:"City Explorer",description:"Clear Data District, Prompt Plaza, and Ethics Avenue.",target:"city-first-three",reward:40},
{id:"academy-graduate",title:"Academy Graduate",description:"Complete the final Academy Central challenge.",target:"city-central",reward:50}
];
function missionDone(target){if(target==="city-first-three")return["city-data","city-prompt","city-ethics"].every(id=>progress.completed[id]);return!!progress.completed[target]}
function renderMissions(){const area=document.querySelector("#mission-list");if(!area)return;area.innerHTML=missionDefinitions.map(m=>{const done=missionDone(m.target),claimed=!!progress.missions[m.id];return '<article class="mission-row '+(claimed?"claimed":"")+'"><div class="mission-mark">'+(claimed?"✓":"✦")+'</div><div><b>'+m.title+'</b><p>'+m.description+'</p><small>'+(claimed?"REWARD CLAIMED":done?"READY TO CLAIM":"IN PROGRESS")+'</small></div><button type="button" class="button '+(done&&!claimed?"button-primary":"button-outline")+'" data-mission="'+m.id+'" '+(!done||claimed?"disabled":"")+'>'+(claimed?"Claimed · "+m.reward+" XP":done?"Claim "+m.reward+" XP":"Locked")+'</button></article>'}).join("");document.querySelectorAll("[data-mission]").forEach(button=>button.onclick=()=>{const m=missionDefinitions.find(x=>x.id===button.dataset.mission);if(!m||!missionDone(m.target)||progress.missions[m.id])return;progress.missions[m.id]=true;award("mission-"+m.id,"Mission: "+m.title,m.reward);renderMissions()})}
function runCityGame(){
  const area = document.querySelector("#city-run-workspace");
  const launchButton = document.querySelector("#start-city-run");
  if (!area) return;

  area.classList.remove("hidden");
  if (launchButton) {
    launchButton.textContent = "City Run opened ✓";
    launchButton.disabled = true;
  }

  area.innerHTML = `
    <div class="arcade-shell">
      <div class="arcade-heading">
        <div>
          <span class="mini-label">CITY RUN / THREE-GATE CHALLENGE</span>
          <h2>Think clearly. Move quickly. Reach the skyline.</h2>
          <p>Answer the three AI checkpoints above the track. Then take control of the runner, switch lanes, avoid barriers, and collect data chips.</p>
        </div>
        <div class="arcade-best">PERSONAL BEST <b id="arcade-best">${progress.bestCityRun || 0}</b></div>
      </div>

      <section class="run-knowledge" id="run-knowledge" aria-labelledby="gate-question">
        <div class="gate-question-top">
          <div><span class="mini-label" id="gate-kicker">GATE 01 / KNOWLEDGE CHECK</span><h3 id="gate-question"></h3></div>
          <span class="gate-count" id="gate-count">01 <small>OF 03</small></span>
        </div>
        <div class="run-knowledge-track" id="run-knowledge-track" aria-label="Three knowledge gates"><i class="current"></i><i></i><i></i></div>
        <div class="gate-answers" id="run-knowledge-question"></div>
        <p id="run-knowledge-feedback" aria-live="polite">Choose the best answer to unlock the first gate.</p>
        <button type="button" class="button button-primary" id="run-knowledge-next" disabled>Check your answer</button>
      </section>

      <div class="arcade-hud">
        <span>GATES <b id="arcade-gates">0 / 3</b></span>
        <span>DATA CHIPS <b id="arcade-chips">0</b></span>
        <span>ENERGY <b id="arcade-lives">♥ ♥ ♥</b></span>
        <span>SCORE <b id="arcade-score">0</b></span>
        <span>TIME <b id="arcade-time">30s</b></span>
      </div>
      <canvas id="city-run-canvas" width="900" height="480" aria-label="City Run game. Use the left and right arrow keys to switch lanes and the up arrow or space bar to jump."></canvas>
      <div class="arcade-controls">
        <button type="button" id="arcade-left" aria-label="Move left">← LEFT</button>
        <button type="button" id="arcade-jump">JUMP ↑</button>
        <button type="button" id="arcade-right" aria-label="Move right">RIGHT →</button>
      </div>
      <p class="arcade-instructions">KEYBOARD: ← → to steer · SPACE / ↑ to jump · MOBILE: use the controls. Clear all three gates and survive the 30-second route.</p>
      <div class="arcade-message" id="arcade-message" aria-live="polite">Pass all three knowledge gates to unlock the run.</div>
      <button type="button" class="button button-primary" id="arcade-start" disabled>Complete the three gates first</button>
    </div>`;

  area.scrollIntoView({ behavior: "smooth", block: "start" });

  const canvas = area.querySelector("#city-run-canvas");
  const ctx = canvas.getContext("2d");
  const qTitle = area.querySelector("#gate-question");
  const qKicker = area.querySelector("#gate-kicker");
  const qCount = area.querySelector("#gate-count");
  const qOptions = area.querySelector("#run-knowledge-question");
  const qFeedback = area.querySelector("#run-knowledge-feedback");
  const qNext = area.querySelector("#run-knowledge-next");
  const track = area.querySelector("#run-knowledge-track");
  const chipsEl = area.querySelector("#arcade-chips");
  const livesEl = area.querySelector("#arcade-lives");
  const scoreEl = area.querySelector("#arcade-score");
  const gatesEl = area.querySelector("#arcade-gates");
  const timeEl = area.querySelector("#arcade-time");
  const message = area.querySelector("#arcade-message");
  const startButton = area.querySelector("#arcade-start");

  const gates = [
    {
      q: "What does a machine-learning model learn from training data?",
      a: ["Patterns that can help it make predictions", "Human emotions and experiences", "A guarantee that every answer is correct"],
      c: 0,
      why: "Training helps a model find patterns. It does not make every prediction correct."
    },
    {
      q: "Why keep a separate test dataset?",
      a: ["To make training take longer", "To check performance on unseen examples", "To hide mistakes from users"],
      c: 1,
      why: "A separate test set shows how well a model handles examples it has not trained on."
    },
    {
      q: "What should you do before trusting an important AI claim?",
      a: ["Trust it if it sounds confident", "Share it immediately", "Verify it with reliable sources"],
      c: 2,
      why: "AI can sound confident and still be wrong. Verify important claims independently."
    }
  ];

  let questionIndex = 0;
  let gateAnswers = [false, false, false];
  let questionAnswered = false;
  let started = false;
  let lane = 1;
  let lives = 5;
  let chips = 0;
  let score = 0;
  let seconds = 30;
  let lastFrame = 0;
  let runStartedAt = 0;
  let spawnTimer = 0;
  let items = [];
  let animationFrame = 0;
  let jumpUntil = 0;
  let hitFlash = 0;
  let cleanedUp = false;
  const laneX = [300, 450, 600];

  const drawRoundRect = (x, y, width, height, radius, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  };

  function updateHud() {
    chipsEl.textContent = String(chips);
    livesEl.textContent = "♥ ".repeat(lives).trim() || "—";
    scoreEl.textContent = String(score);
    gatesEl.textContent = gateAnswers.filter(Boolean).length + " / 3";
    timeEl.textContent = Math.ceil(seconds) + "s";
  }

  function renderQuestion() {
    const question = gates[questionIndex];
    questionAnswered = false;
    qKicker.textContent = "GATE 0" + (questionIndex + 1) + " / KNOWLEDGE CHECK";
    qCount.innerHTML = "0" + (questionIndex + 1) + " <small>OF 03</small>";
    qTitle.textContent = question.q;
    track.innerHTML = gates.map((_, index) =>
      '<i class="' + (gateAnswers[index] ? "passed" : index === questionIndex ? "current" : "") + '"></i>'
    ).join("");
    qOptions.innerHTML = question.a.map((answer, index) =>
      '<button type="button" class="answer-option" data-gate-answer="' + index + '">' +
      String.fromCharCode(65 + index) + ". " + answer + "</button>"
    ).join("");
    qFeedback.textContent = "Choose the best answer to unlock Gate " + (questionIndex + 1) + ".";
    qNext.disabled = true;
    qNext.textContent = "Check your answer";

    qOptions.querySelectorAll("[data-gate-answer]").forEach(button => {
      button.addEventListener("click", () => {
        if (questionAnswered) return;
        questionAnswered = true;
        const chosen = Number(button.dataset.gateAnswer);
        const correct = chosen === question.c;
        qOptions.querySelectorAll("button").forEach((option, index) => {
          option.disabled = true;
          if (index === question.c) option.classList.add("correct");
          else if (index === chosen) option.classList.add("incorrect");
        });
        if (correct) {
          gateAnswers[questionIndex] = true;
          qFeedback.textContent = "Gate unlocked. " + question.why;
          qNext.textContent = questionIndex === 2 ? "Unlock the City Run →" : "Continue to Gate " + (questionIndex + 2) + " →";
        } else {
          qFeedback.textContent = "Not quite. " + question.why + " Try this gate again.";
          qNext.textContent = "Retry Gate " + (questionIndex + 1) + " ↻";
        }
        qNext.disabled = false;
      });
    });
  }

  qNext.addEventListener("click", () => {
    if (!questionAnswered) return;
    if (!gateAnswers[questionIndex]) {
      renderQuestion();
      return;
    }
    if (questionIndex < 2) {
      questionIndex += 1;
      renderQuestion();
      return;
    }
    qFeedback.textContent = "All three knowledge gates are clear. Now steer through the city and collect data chips.";
    qOptions.innerHTML = '<div class="gate-clear-note">✓ All three knowledge gates cleared</div>';
    qNext.hidden = true;
    startButton.disabled = false;
    startButton.textContent = "Start City Run ↗";
    message.textContent = "Your runner is ready. Stay alert and avoid the barriers.";
  });

  function paint(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0b1728";
    ctx.fillRect(0, 0, 900, 480);
    ctx.fillStyle = "#142b42";
    ctx.beginPath();
    ctx.moveTo(205, 0); ctx.lineTo(695, 0); ctx.lineTo(850, 480); ctx.lineTo(50, 480);
    ctx.closePath(); ctx.fill();
    // Compact skyline gives the run a recognizable destination and sense of depth.
    const buildings = [
      [8,210,62,180],[78,150,72,240],[155,235,42,155],[700,190,58,200],
      [766,125,70,265],[845,220,48,170]
    ];
    buildings.forEach(([x,y,w,h],index)=>{
      ctx.fillStyle=index%2?"#18364d":"#10283d";ctx.fillRect(x,y,w,h);
      ctx.fillStyle="#47738a";ctx.fillRect(x+8,y+12,5,7);ctx.fillRect(x+25,y+12,5,7);
      ctx.fillRect(x+8,y+32,5,7);ctx.fillRect(x+25,y+32,5,7);
      if(w>55){ctx.fillRect(x+45,y+32,5,7);ctx.fillRect(x+45,y+52,5,7);}
    });
    ctx.fillStyle="#7bd9d0";ctx.font="bold 11px monospace";ctx.textAlign="center";
    ctx.fillText("AI CITY",450,105);

    ctx.strokeStyle = "#496782";
    ctx.lineWidth = 4;
    ctx.setLineDash([22, 18]);
    ctx.beginPath();
    ctx.moveTo(368, 0); ctx.lineTo(330, 480);
    ctx.moveTo(532, 0); ctx.lineTo(570, 480);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let index = 0; index < 3; index += 1) {
      const x = laneX[index];
      const open = gateAnswers[index];
      ctx.fillStyle = open ? "#4ed0a8" : "#e6a46b";
      ctx.fillRect(x - 43, 70, 12, 150);
      ctx.fillRect(x + 31, 70, 12, 150);
      ctx.fillRect(x - 43, 70, 86, 9);
      ctx.fillStyle = "#dceaf7";
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "center";
      ctx.fillText("GATE " + (index + 1), x, 55);
    }

    items.forEach(item => {
      const x = laneX[item.lane];
      if (item.type === "chip") {
        ctx.save();
        ctx.translate(x, item.y);
        ctx.rotate(now / 400);
        ctx.fillStyle = "#72e5c0";
        ctx.fillRect(-11, -11, 22, 22);
        ctx.restore();
      } else {
        drawRoundRect(x - 26, item.y - 23, 52, 46, 8, "#ff9e6c");
      }
    });

    const jumping = now < jumpUntil;
    const playerY = jumping ? 335 : 390;
    ctx.save();
    ctx.translate(laneX[lane], playerY);
    ctx.shadowColor = "#67dfff";
    ctx.shadowBlur = 16;
    drawRoundRect(-21, -30, 42, 54, 13, hitFlash > 0 ? "#ff7485" : "#68dfff");
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#092238";
    ctx.beginPath();
    ctx.arc(-7, -9, 3, 0, Math.PI * 2);
    ctx.arc(7, -9, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d8f8ff";
    ctx.fillRect(-12, 18, 9, 10);
    ctx.fillRect(4, 18, 9, 10);
    ctx.restore();

    ctx.fillStyle = "#d5e7f5";
    ctx.font = "12px monospace";
    ctx.textAlign = "left";
    ctx.fillText("CITY RUN / 30 SECOND SPRINT", 24, 28);
  }

  function finishRun(won) {
    started = false;
    cancelAnimationFrame(animationFrame);
    const best = Math.max(progress.bestCityRun || 0, score);
    progress.bestCityRun = best;
    saveProgress();
    area.querySelector("#arcade-best").textContent = String(best);
    message.textContent = won
      ? "All three gates cleared. You reached the skyline!"
      : "Run over. Try again and beat your best score.";
    if (won) award("city-run", "City Run completed", 50);
    startButton.hidden = false;\n    startButton.classList.remove("hidden");
    startButton.disabled = false;
    startButton.textContent = "Run Again ↻";
    area.querySelector("#arcade-start").focus();
  }

  function gameLoop(timestamp) {
    if (!started) return;
    const delta = Math.min(0.08, (timestamp - lastFrame) / 1000 || 0);
    lastFrame = timestamp;
    seconds = Math.max(0, 30 - (timestamp - runStartedAt) / 1000);
    spawnTimer += delta;
    hitFlash = Math.max(0, hitFlash - delta);

    if (spawnTimer > 1.25) {
      spawnTimer = 0;
      items.push({
        lane: Math.floor(Math.random() * 3),
        y: -30,
        type: Math.random() < 0.84 ? "chip" : "barrier"
      });
    }

    const speed = 175 + Math.min(65, (30 - seconds) * 2);
    items.forEach(item => { item.y += speed * delta; });
    items = items.filter(item => {
      if (item.y > 365 && item.y < 435 && item.lane === lane) {
        if (item.type === "chip") {
          chips += 1;
          score += 25;
          item.y = 600;
        } else if (timestamp > jumpUntil) {
          lives -= 1;
          hitFlash = 0.3;
          item.y = 600;
        }
      }
      return item.y < 520;
    });

    score = Math.max(score, Math.floor((30 - seconds) * 2) + chips * 25);
    updateHud();
    paint(timestamp);

    if (lives <= 0) {
      finishRun(false);
      return;
    }
    if (seconds <= 0) {
      finishRun(true);
      return;
    }
    animationFrame = requestAnimationFrame(gameLoop);
  }

  function moveLane(direction) {
    if (started) lane = Math.max(0, Math.min(2, lane + direction));
  }

  function jump() {
    if (started) jumpUntil = performance.now() + 650;
  }

  const onKeyDown = event => {
    if (!started) return;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)) {
      event.preventDefault();
      if (event.key === "ArrowLeft") moveLane(-1);
      if (event.key === "ArrowRight") moveLane(1);
      if (event.key === "ArrowUp" || event.key === " ") jump();
    }
  };

  const cleanup = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    started = false;
    cancelAnimationFrame(animationFrame);
    document.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("hashchange", cleanup);
  };
  document.addEventListener("keydown", onKeyDown);
  window.addEventListener("hashchange", cleanup, { once: true });

  area.querySelector("#arcade-left").addEventListener("click", () => moveLane(-1));
  area.querySelector("#arcade-right").addEventListener("click", () => moveLane(1));
  area.querySelector("#arcade-jump").addEventListener("click", jump);
  startButton.addEventListener("click", () => {
    if (started) return;
    started = true;
    lane = 1;
    lives = 5;
    chips = 0;
    score = 0;
    seconds = 30;
    spawnTimer = 0;
    items = [];
    jumpUntil = 0;
    hitFlash = 0;
    runStartedAt = performance.now();
    lastFrame = runStartedAt;
    startButton.hidden = true;\n    startButton.classList.add("hidden");
    message.textContent = "Run started. Switch lanes to collect chips and jump over barriers.";
    updateHud();
    paint(lastFrame);
    animationFrame = requestAnimationFrame(gameLoop);
  });

  renderQuestion();
  updateHud();
  paint(0);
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
  set("#nav-level","LEVEL "+String(level.number).padStart(2,"0"));set("#nav-xp",progress.xp+" XP");
  set("#home-level","LEVEL "+String(level.number).padStart(2,"0"));const homeXp=document.querySelector("#home-xp");if(homeXp)homeXp.innerHTML=progress.xp+' <small>XP</small>';
  set("#next-level",level.number===8?"Highest level reached":(level.target-progress.xp)+" XP to "+level.next);
  const bar=document.querySelector("#xp-bar");if(bar)bar.style.width=(level.number===8?100:Math.min(100,(progress.xp-level.base)/(level.target-level.base)*100))+"%";
  set("#progress-count",done+" activities completed");set("#xp-next",progress.xp+" / "+level.target+" XP");
  set("#journey-xp",progress.xp+" XP");set("#journey-level",String(level.number).padStart(2,"0")+" · "+level.name);
  set("#journey-next",level.number===8?"Top level achieved":(level.target-progress.xp)+" XP to "+level.next);set("#journey-done",done);
  ["fundamentals","tools","ethics"].forEach(id=>{const node=document.querySelector("#status-"+id);if(node){node.textContent=progress.completed[id]?"COMPLETED":"NOT STARTED";node.classList.toggle("done",!!progress.completed[id])}});
  const badgesArea=document.querySelector("#badge-list");
  if(badgesArea)badgesArea.innerHTML=achievementCatalog.map(([name,desc,mark,key])=>{const earned=progress.badges.includes(name)||!!progress.completed[key];return '<div class="badge-item '+(earned?"earned":"locked")+'"><span class="badge-mark">'+mark+'</span><span><b>'+name+'</b><small>'+desc+'</small></span></div>'}).join("");
  const historyArea=document.querySelector("#activity-list");
  if(historyArea)historyArea.innerHTML=progress.history.length?progress.history.map(item=>'<div class="activity-entry"><i>✦</i><span><b>'+escapeHtml(item.label)+'</b><small>'+escapeHtml(item.date||"")+' · +'+(Number(item.xp)||0)+' XP</small></span></div>').join(""):'<p class="muted">Your first completed activity will appear here.</p>';
  const best=document.querySelector("#run-best");if(best)best.textContent=progress.bestCityRun||0;
}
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
if(typeof cityUnlocks==="function")cityUnlocks();
if(typeof renderMissions==="function")renderMissions();


/* Interactive home model: a small, transparent pattern-recognition demo. */
(function connectHomeSimulator(){
  const choices=[...document.querySelectorAll(".signal-choice")];
  const run=document.querySelector("#run-simulator");
  const result=document.querySelector("#simulator-result");
  const core=document.querySelector("#signal-core");
  if(!choices.length||!run||!result||!core)return;
  let signal="sun";
  const labels={sun:"Sunny",rain:"Rainy",cloud:"Cloudy"};
  choices.forEach(button=>button.addEventListener("click",()=>{
    signal=button.dataset.signal;
    choices.forEach(item=>item.classList.toggle("active",item===button));
    result.textContent=labels[signal]+" signal selected. Run the model to see its prediction.";
    core.textContent="AI";
    core.classList.remove("model-running","model-result");
  }));
  run.addEventListener("click",()=>{
    core.classList.remove("model-result");core.classList.add("model-running");
    result.textContent="Scanning the input and comparing learned patterns…";
    window.setTimeout(()=>{
      const predictions={sun:"Prediction: HIGH solar output. The model matched a strong sunlight pattern.",rain:"Prediction: LOW solar output. The model matched a low-light pattern.",cloud:"Prediction: MODERATE solar output. The model matched a partial-light pattern."};
      core.classList.remove("model-running");core.classList.add("model-result");
      core.textContent=signal==="sun"?"HIGH":signal==="rain"?"LOW":"MID";
      result.textContent=predictions[signal];
    },420);
  });
})();

/* Keep the illustrated map and district cards in sync with progression. */
function cityUnlocks(){
  const lessons=["fundamentals","tools","ethics"].every(id=>!!progress.completed[id]);
  const firstDistricts=["city-data","city-prompt","city-ethics"].every(id=>!!progress.completed[id]);
  const towerDone=!!progress.completed["city-tower"];
  const unlocked={data:true,prompt:true,ethics:true,tower:lessons,central:firstDistricts&&towerDone};
  const done={data:!!progress.completed["city-data"],prompt:!!progress.completed["city-prompt"],ethics:!!progress.completed["city-ethics"],tower:towerDone,central:!!progress.completed["city-central"]};
  const labels={data:"Data District",prompt:"Prompt Plaza",ethics:"Ethics Avenue",tower:"Neural Tower",central:"Academy Central"};
  Object.keys(unlocked).forEach(id=>{
    document.querySelectorAll('[data-district="'+id+'"]').forEach(button=>{
      button.disabled=!unlocked[id];
      button.classList.toggle("locked",!unlocked[id]);
      button.classList.toggle("completed",done[id]);
      const status=button.querySelector("em");
      if(status)status.textContent=done[id]?"CLEARED ✓":unlocked[id]?"ENTER ↗":"LOCKED";
    });
  });
  const tower=document.querySelector("#district-tower");
  const central=document.querySelector("#district-central");
  if(tower){tower.classList.toggle("locked",!lessons);tower.classList.toggle("completed",towerDone);tower.querySelector(".district-id").textContent=lessons?"DISTRICT 04":"DISTRICT 04 · LOCKED";const b=tower.querySelector(".district-open");b.disabled=!lessons;b.textContent=towerDone?"Replay tower challenge":lessons?"Enter district ↗":"Complete all lessons first";}
  if(central){const open=firstDistricts&&towerDone;central.classList.toggle("locked",!open);central.classList.toggle("completed",done.central);central.querySelector(".district-id").textContent=open?"DISTRICT 05":"DISTRICT 05 · LOCKED";const b=central.querySelector(".district-open");b.disabled=!open;b.textContent=done.central?"Replay graduation challenge":open?"Enter district ↗":"Clear three districts and the Tower";}
  ["data","prompt","ethics"].forEach(id=>{const card=document.querySelector('#city .district-card [data-district="'+id+'"]')?.closest(".district-card");if(card)card.classList.toggle("completed",done[id]);});
  const count=document.querySelector("#city-cleared-count");if(count)count.textContent=Object.values(done).filter(Boolean).length+" / 5";
}
cityUnlocks();

/* The map pins are real controls, not decorative markers. */
document.querySelectorAll(".map-district[data-district]").forEach(button=>{
  button.addEventListener("click",()=>openDistrict(button.dataset.district));
});

document.querySelectorAll("#city .district-open[data-district]").forEach(button=>{button.addEventListener("click",()=>openDistrict(button.dataset.district));});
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
 area.innerHTML=`<span class="mini-label">EXPERIMENT 05 / NEURAL NETWORK STUDIO</span><h2>Give a tiny neuron a signal.</h2><p>A real neural network has many connected neurons. This simplified single-neuron model multiplies each input by a weight, adds the results, and compares the total with a threshold.</p><div class="neuron-layout"><div class="neuron-controls"><h3>01 / INPUT SIGNALS</h3><label>Study time <strong id="signal-study-value">80%</strong><input id="signal-study" type="range" min="0" max="100" value="80"></label><label>Practice questions <strong id="signal-practice-value">60%</strong><input id="signal-practice" type="range" min="0" max="100" value="60"></label><label>Sleep quality <strong id="signal-sleep-value">40%</strong><input id="signal-sleep" type="range" min="0" max="100" value="40"></label><h3>02 / CONNECTION WEIGHTS</h3><label>Study weight <strong id="weight-study-value">0.8</strong><input id="weight-study" type="range" min="-10" max="10" value="8"></label><label>Practice weight <strong id="weight-practice-value">1.0</strong><input id="weight-practice" type="range" min="-10" max="10" value="10"></label><label>Sleep weight <strong id="weight-sleep-value">0.5</strong><input id="weight-sleep" type="range" min="-10" max="10" value="5"></label><label>Activation threshold <strong id="neuron-threshold-value">1.00</strong><input id="neuron-threshold" type="range" min="0" max="200" value="100"></label></div><div class="neuron-visual"><span class="mini-label">LIVE NETWORK / ONE NEURON</span><svg viewBox="0 0 520 310" role="img" aria-label="Three input signals connect to one neuron and an output"><path id="edge-study" d="M90 65 L260 155" /><path id="edge-practice" d="M90 155 L260 155" /><path id="edge-sleep" d="M90 245 L260 155" /><path id="edge-output" d="M330 155 L450 155" /><circle cx="65" cy="65" r="28"/><circle cx="65" cy="155" r="28"/><circle cx="65" cy="245" r="28"/><circle cx="295" cy="155" r="42" class="neuron-core"/><circle cx="465" cy="155" r="28" class="neuron-output"/><text x="65" y="70" text-anchor="middle">S</text><text x="65" y="160" text-anchor="middle">P</text><text x="65" y="250" text-anchor="middle">Z</text><text x="295" y="160" text-anchor="middle">Σ</text><text x="465" y="160" text-anchor="middle" id="neuron-output-letter">0</text><text x="65" y="25" text-anchor="middle" class="svg-caption">INPUTS</text><text x="295" y="88" text-anchor="middle" class="svg-caption">NEURON</text><text x="465" y="108" text-anchor="middle" class="svg-caption">OUTPUT</text></svg><div class="neuron-result"><div><span class="mini-label">WEIGHTED SUM</span><strong id="neuron-sum">1.24</strong></div><div><span class="mini-label">ACTIVATION</span><strong id="neuron-activation">ON</strong></div></div><p id="neuron-explanation">The weighted sum is at or above the threshold, so the neuron activates.</p><button type="button" class="button button-outline" id="neuron-reset">Reset experiment</button></div></div><p class="neuron-note">This is a teaching model, not a full neural network. The labels are illustrative inputs, not a real prediction about student performance.</p>`;
 const ids=["study","practice","sleep"];
 const update=()=>{let sum=0;ids.forEach(id=>{const input=Number(document.querySelector("#signal-"+id).value)/100,weight=Number(document.querySelector("#weight-"+id).value)/10;sum+=input*weight;document.querySelector("#signal-"+id+"-value").textContent=Math.round(input*100)+"%";document.querySelector("#weight-"+id+"-value").textContent=weight.toFixed(1);const edge=document.querySelector("#edge-"+id);edge.style.strokeWidth=String(1+Math.abs(weight)*1.1);edge.style.opacity=String(.25+Math.abs(weight)/14);edge.style.stroke=weight<0?"#ff8a91":"#43d9e8"});const threshold=Number(document.querySelector("#neuron-threshold").value)/100,active=sum>=threshold;document.querySelector(".neuron-output").classList.toggle("active",active);document.querySelector("#edge-output").style.stroke=active?"#38c9a5":"#657d96";document.querySelector("#edge-output").style.strokeWidth=active?"4":"2";document.querySelector("#neuron-threshold-value").textContent=threshold.toFixed(2);document.querySelector("#neuron-sum").textContent=sum.toFixed(2);document.querySelector("#neuron-activation").textContent=active?"ON":"OFF";document.querySelector("#neuron-output-letter").textContent=active?"1":"0";document.querySelector(".neuron-output").classList.toggle("active",active);document.querySelector("#neuron-explanation").textContent="Weighted sum "+sum.toFixed(2)+" is "+(active?"at or above":"below")+" the "+threshold.toFixed(2)+" threshold, so the neuron is "+(active?"activated.":"not activated.");};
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
 tower:{title:"Neural Network Tower · Generalization Test",tests:[
 ["A model scores 98% on training data but 61% on new test data. What might this indicate?",["Overfitting","Perfect generalization","A guaranteed fair model"],0,"A large gap can mean the model memorized training patterns that do not transfer to new examples."],
 ["What is the purpose of validation data?",["Help tune a model without using the final test set","Replace all training data","Guarantee a perfect score"],0,"Validation data helps compare settings during development. The test set should remain separate for final evaluation."],
 ["A model is too simple to capture the pattern. What is this often called?",["Underfitting","Overfitting","Data leakage"],0,"Underfitting happens when a model cannot learn the important structure in the data."],
 ["Why can a very complex model perform poorly on new examples?",["It may learn noise or details unique to training data","It always uses too little memory","It cannot process numbers"],0,"Complexity can make a model fit noise. Evaluate on unseen examples and consider simpler models or regularization."],
 ["The test set was accidentally used while tuning the model many times. What is the risk?",["The test set is no longer an independent final check","The model becomes automatically unbiased","The training data disappears"],0,"Repeatedly tuning against the test set leaks information into development decisions and makes the final score less trustworthy."]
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
 const safeguards=[
  ["Representative testing","The tool has been tested with examples that reflect the people and situations it will serve.","Test performance across relevant groups and real-use conditions."],
  ["Privacy protection","Only necessary data is collected, and students can understand how it is used.","Explain data collection, retention, and access in plain language."],
  ["Human oversight","A responsible person can review important recommendations and intervene.","Do not let the system make high-impact decisions without meaningful review."],
  ["Correction and appeal","Users have a clear way to report mistakes or challenge an outcome.","A reliable process needs a path to fix errors and respond to concerns."],
  ["Accuracy and limitations","Important claims and references are checked, and known limitations are disclosed.","A polished answer is not proof. Verify sources and communicate uncertainty."]
 ];
 let checked=new Set();
 const render=()=>{
  const score=checked.size*20,ready=checked.size===safeguards.length;
  area.innerHTML='<div class="launch-review"><div class="district-run-head"><div><span class="mini-label">ACADEMY CENTRAL / RESPONSIBLE LAUNCH REVIEW</span><h2>Would you approve this AI tool?</h2><p>A school wants to launch an AI study assistant. You are the review team. Check each safeguard only when the team has evidence that it is in place.</p></div><div class="launch-score"><b>'+score+'</b><small>OF 100</small></div></div><div class="launch-meter"><span style="width:'+score+'%"></span></div><div class="launch-status '+(ready?"ready":score>=60?"review":"")+'">'+(ready?"READY FOR A CONTROLLED PILOT":score>=60?"MORE EVIDENCE NEEDED":"NOT READY TO LAUNCH")+'</div><div class="launch-checks">'+safeguards.map((item,i)=>'<label class="launch-check '+(checked.has(i)?"checked":"")+'"><input type="checkbox" data-launch-check="'+i+'" '+(checked.has(i)?"checked":"")+'><span class="launch-check-copy"><b>'+item[0]+'</b><small>'+item[1]+'</small><em>'+item[2]+'</em></span><span class="launch-check-mark">'+(checked.has(i)?"✓":"＋")+'</span></label>').join("")+'</div><p class="launch-guidance" id="launch-guidance">'+(ready?"All five safeguards are checked. A controlled pilot can begin with monitoring and a plan to pause if problems appear.": "Review the safeguards and look for evidence—not promises. "+(5-checked.size)+" item(s) still need to be verified.")+'</p><div class="launch-actions"><button type="button" class="button button-primary" id="launch-approve" '+(!ready?"disabled":"")+'>Approve controlled pilot ↗</button><button type="button" class="button button-outline" id="launch-reset">Reset review</button></div><div id="launch-report" aria-live="polite"></div></div>';
  area.querySelectorAll("[data-launch-check]").forEach(input=>input.onchange=()=>{const i=Number(input.dataset.launchCheck);if(input.checked)checked.add(i);else checked.delete(i);render()});
  area.querySelector("#launch-reset").onclick=()=>{checked.clear();render()};
  area.querySelector("#launch-approve").onclick=()=>{
   if(checked.size!==5)return;
   if(!progress.completed["city-central"])award("city-central","Academy Central completed",30);
   cityUnlocks();
   area.querySelector("#launch-report").innerHTML='<div class="launch-report"><span class="mini-label">REVIEW COMPLETE</span><h3>Controlled pilot approved.</h3><p>Keep monitoring outcomes, collect feedback, and be ready to pause or revise the tool if new risks appear.</p><button type="button" class="button button-primary" id="launch-return">Return to AI City ↗</button></div>';
   area.querySelector("#launch-return").onclick=()=>{area.classList.add("hidden");document.querySelector(".city-map-shell").scrollIntoView({behavior:"smooth"})};
  };
 };
 render();area.scrollIntoView({behavior:"smooth",block:"start"});
}

function openPromptWorkshop(area){
 area.classList.remove("hidden");
 area.innerHTML='<div class="district-run-head"><div><span class="mini-label">PROMPT PLAZA / LIVE PROMPT BUILDER</span><h2>Design an instruction that works.</h2><p>Build a useful prompt and get a live score. A strong prompt gives direction, context, and a way to judge the result.</p></div><div class="district-run-score"><b id="city-prompt-score">0</b><small>QUALITY / 100</small></div></div><div class="prompt-workshop-grid"><div class="prompt-workshop-fields"><label>Task / what should the AI do?<textarea id="city-prompt-task" placeholder="Create a 5-day biology study plan with active recall"></textarea></label><label>Context / what should it know?<textarea id="city-prompt-context" placeholder="I have 45 minutes each day, a test next Friday, and struggle with cell biology"></textarea></label><div class="prompt-workshop-selects"><label>Audience<select id="city-prompt-audience"><option>High school student</option><option>Beginner</option><option>Advanced learner</option></select></label><label>Format<select id="city-prompt-format"><option>Day-by-day table</option><option>Checklist</option><option>Short numbered plan</option></select></label><label>Constraints / success criteria<input id="city-prompt-constraints" placeholder="Include breaks and a 10-question review quiz"></label></div></div><div class="prompt-live-preview"><span class="mini-label">LIVE PROMPT PREVIEW</span><pre id="city-prompt-preview">Your prompt will appear here as you build it.</pre><div class="quality-meter"><span id="city-prompt-meter"></span></div><strong id="city-prompt-feedback">0 / 100 · Add details to score your prompt.</strong><small id="city-copy-status" aria-live="polite"></small><button type="button" class="button button-outline" id="city-copy-prompt">Copy prompt</button></div></div><div class="prompt-workshop-actions"><span id="prompt-ready-status">Reach 70 / 100 to pass this mission.</span><button type="button" class="button button-primary" id="city-prompt-complete" disabled>Complete prompt mission ↗</button></div>';
 const task=area.querySelector("#city-prompt-task"),context=area.querySelector("#city-prompt-context"),constraints=area.querySelector("#city-prompt-constraints"),preview=area.querySelector("#city-prompt-preview"),done=area.querySelector("#city-prompt-complete");
 const update=()=>{
  const t=task.value.trim(),c=context.value.trim(),k=constraints.value.trim();
  const score=(t.length>=25?25:t.length>=10?16:t?6:0)+(c.length>=35?20:c.length>=12?12:c?4:0)+15+15+(k.length>=25?15:k.length>=8?9:k?3:0)+(/\b(explain|create|compare|analy[sz]e|design|summari[sz]e|evaluate|list|build|write)\b/i.test(t)?10:0);
  preview.textContent=[t?"Task: "+t:"",c?"Context: "+c:"","Audience: "+area.querySelector("#city-prompt-audience").value,"Format: "+area.querySelector("#city-prompt-format").value,k?"Constraints: "+k:""].filter(Boolean).join("\n\n")||"Your prompt will appear here as you build it.";
  area.querySelector("#city-prompt-score").textContent=score;area.querySelector("#city-prompt-meter").style.width=score+"%";
  area.querySelector("#city-prompt-feedback").textContent=score>=85?"Excellent structure. Verify the final answer before relying on it.":score>=70?"Strong prompt. You have enough detail to complete the mission.":t.length<10?"Start with a clear action and goal.":c.length<12?"Add relevant context and what you already know.":k.length<8?"Add a constraint or define what a good answer should include.":"Add more specific details to the task and context.";
  done.disabled=score<70;area.querySelector("#prompt-ready-status").textContent=score>=70?"Prompt quality target reached. Ready to complete.":"Current score: "+score+" / 100 · reach 70 to pass.";
 };
 area.querySelectorAll("textarea,input,select").forEach(el=>el.addEventListener("input",update));
 area.querySelector("#city-copy-prompt").onclick=async()=>{try{await navigator.clipboard.writeText(preview.textContent);area.querySelector("#city-copy-status").textContent="Copied to clipboard."}catch(e){area.querySelector("#city-copy-status").textContent="Select the preview text and copy it."}};
 done.onclick=()=>{award("city-prompt","Prompt Plaza completed",20);done.disabled=true;done.textContent="Prompt mission complete ✓";};
 update();area.scrollIntoView({behavior:"smooth",block:"start"});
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
function openNeuralWorkshop(area){
 area.classList.remove("hidden");
 area.innerHTML='<div class="district-run-head"><div><span class="mini-label">NEURAL TOWER / NETWORK STUDIO</span><h2>Tune a tiny neural network.</h2><p>Change the strength of two input connections and the activation threshold. Watch how a simple neuron combines signals and makes a decision.</p></div><div class="district-run-score"><b>01</b><small>NEURON</small></div></div><div class="neural-workshop-grid"><div class="neural-diagram"><div class="neural-input"><span>Signal A</span><b>0.80</b></div><div class="neural-input"><span>Signal B</span><b>0.40</b></div><div class="neural-node" id="neuron-node">Σ</div><div class="neural-output"><span id="neuron-output-label">WAITING</span><b id="neuron-output-value">—</b></div></div><div class="neural-controls"><label>Connection A <input id="weight-a" type="range" min="-100" max="100" value="60"><output id="weight-a-value">0.60</output></label><label>Connection B <input id="weight-b" type="range" min="-100" max="100" value="30"><output id="weight-b-value">0.30</output></label><label>Activation threshold <input id="neuron-threshold" type="range" min="-100" max="100" value="35"><output id="neuron-threshold-value">0.35</output></label><div class="neural-result"><span class="mini-label">COMBINED SIGNAL</span><strong id="neuron-sum">0.60</strong><p id="neuron-explain">The neuron activates when its combined signal reaches the threshold.</p></div></div></div><div class="neural-workshop-actions"><span id="neural-validation" aria-live="polite">Adjust at least one connection or threshold, then validate.</span><button type="button" class="button button-primary" id="validate-neural" disabled>Validate this network ↗</button></div>';
 const a=area.querySelector("#weight-a"),b=area.querySelector("#weight-b"),threshold=area.querySelector("#neuron-threshold"),validate=area.querySelector("#validate-neural");let changed=false;
 const update=()=>{const sum=.8*(+a.value/100)+.4*(+b.value/100),t=+threshold.value/100,on=sum>=t;area.querySelector("#weight-a-value").textContent=(+a.value/100).toFixed(2);area.querySelector("#weight-b-value").textContent=(+b.value/100).toFixed(2);area.querySelector("#neuron-threshold-value").textContent=t.toFixed(2);area.querySelector("#neuron-sum").textContent=sum.toFixed(2);area.querySelector("#neuron-node").classList.toggle("active",on);area.querySelector("#neuron-output-label").textContent=on?"ACTIVATED":"INACTIVE";area.querySelector("#neuron-output-value").textContent=on?"1":"0";area.querySelector("#neuron-explain").textContent="Combined signal "+sum.toFixed(2)+(on?" meets":" does not meet")+" the threshold "+t.toFixed(2)+".";};
 [a,b,threshold].forEach(el=>el.addEventListener("input",()=>{changed=true;validate.disabled=false;update()}));
 validate.onclick=()=>{if(!changed)return;award("city-tower","Neural Tower completed",25);validate.disabled=true;validate.textContent="Network validated ✓";area.querySelector("#neural-validation").textContent="Validation complete. Your network is ready for the final launch review.";};
 update();area.scrollIntoView({behavior:"smooth",block:"start"});
}

function openDistrict(id){
 if(id==="central"){openLaunchReview();return;}
 if(id==="data"){openDataWorkshop();return;}
 if(id==="prompt"){openPromptWorkshop(document.querySelector("#city-challenge"));return;}
 if(id==="ethics"){openEthicsWorkshop(document.querySelector("#city-challenge"));return;}
 if(id==="tower"){openNeuralWorkshop(document.querySelector("#city-challenge"));return;}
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
 let color=100,shape=70,neighbors=3;
 const examples=[{color:"red",shape:"round",type:"apple"},{color:"green",shape:"round",type:"apple"},{color:"red",shape:"oval",type:"apple"},{color:"orange",shape:"round",type:"orange"},{color:"orange",shape:"oval",type:"orange"}];
 area.innerHTML='<div class="model-playground tuner-workspace"><div class="district-run-head"><div><span class="mini-label">EXPERIMENT 02 / MODEL BEHAVIOR</span><h2>What does the model pay attention to?</h2><p>Change how much color and shape matter, choose how many nearby examples vote, and test a new fruit. Watch the prediction update.</p></div><div class="district-run-score"><b id="tuner-prediction">APPLE</b><small>MODEL PREDICTION</small></div></div><div class="tuner-layout"><div class="playground-controls"><label>Color importance <strong id="tuner-color-value">100%</strong><input id="tuner-color-weight" type="range" min="0" max="100" value="100" step="10"></label><label>Shape importance <strong id="tuner-shape-value">70%</strong><input id="tuner-shape-weight" type="range" min="0" max="100" value="70" step="10"></label><label>Neighbors voting <strong id="tuner-neighbors-value">3</strong><input id="tuner-neighbors" type="range" min="1" max="5" value="3"></label><label>Test fruit color<select id="tuner-color"><option value="red">Red</option><option value="green">Green</option><option value="orange">Orange</option></select></label><label>Test fruit shape<select id="tuner-shape"><option value="round">Round</option><option value="oval">Oval</option></select></label></div><div class="tuner-result"><span class="mini-label">LIVE MODEL OUTPUT</span><strong id="tuner-prediction-copy">APPLE</strong><b id="tuner-votes">3 apple · 0 orange</b><p id="tuner-explanation">Change a setting to see how the model responds.</p><div class="tuner-note">This is a small nearest-neighbor simulation using the examples shown—not a real fruit-recognition system.</div></div></div></div>';
 const colorInput=area.querySelector("#tuner-color-weight"),shapeInput=area.querySelector("#tuner-shape-weight"),neighborInput=area.querySelector("#tuner-neighbors");
 const update=()=>{
  const fruit={color:area.querySelector("#tuner-color").value,shape:area.querySelector("#tuner-shape").value};
  const ranked=examples.map(item=>({...item,distance:(item.color===fruit.color?0:color/100)+(item.shape===fruit.shape?0:shape/100)})).sort((a,b)=>a.distance-b.distance).slice(0,neighbors);
  const votes={apple:0,orange:0};ranked.forEach(item=>votes[item.type]++);
  const prediction=votes.apple===votes.orange?ranked[0].type:votes.apple>votes.orange?"apple":"orange";
  area.querySelector("#tuner-prediction").textContent=prediction.toUpperCase();area.querySelector("#tuner-prediction-copy").textContent=prediction.toUpperCase();
  area.querySelector("#tuner-votes").textContent=votes.apple+" apple · "+votes.orange+" orange";
  area.querySelector("#tuner-explanation").textContent="The "+neighbors+" closest examples voted using color weight "+color+"% and shape weight "+shape+"%.";
  area.querySelector("#tuner-color-value").textContent=color+"%";area.querySelector("#tuner-shape-value").textContent=shape+"%";area.querySelector("#tuner-neighbors-value").textContent=neighbors;
 };
 colorInput.oninput=()=>{color=+colorInput.value;update()};shapeInput.oninput=()=>{shape=+shapeInput.value;update()};neighborInput.oninput=()=>{neighbors=+neighborInput.value;update()};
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
    const item=cases[step];answered=false;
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
