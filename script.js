const quizData = [

{
question:"Do you enjoy coding?",
career:"Software Developer"
},

{
question:"Do you like analyzing data?",
career:"Data Analyst"
},

{
question:"Are you interested in Artificial Intelligence?",
career:"AI Engineer"
},

{
question:"Do you enjoy designing websites?",
career:"UI/UX Designer"
},

{
question:"Are you interested in Cybersecurity?",
career:"Cybersecurity Analyst"
}

];

let currentQuestion = 0;
let selectedCareer = "";

const question =
document.getElementById("question");

const answers =
document.getElementById("answers");

const nextBtn =
document.getElementById("nextBtn");

const progress =
document.getElementById("progress");

function loadQuestion(){

const q = quizData[currentQuestion];

question.textContent = q.question;

answers.innerHTML = "";

["Yes","Sometimes","No"].forEach(answer=>{

const btn =
document.createElement("button");

btn.textContent = answer;

btn.classList.add("option");

btn.addEventListener("click",()=>{

document
.querySelectorAll(".option")
.forEach(opt=>
opt.classList.remove("selected"));

btn.classList.add("selected");

if(answer==="Yes"){
selectedCareer=q.career;
}

});

answers.appendChild(btn);

});

progress.style.width =
((currentQuestion+1)/
quizData.length)*100 + "%";
}

loadQuestion();

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion < quizData.length){

loadQuestion();

}
else{

showResult();

}

});

function showResult(){

    document.querySelector(".quiz-card").style.display = "none";

    const result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = `
        <h2>🎯 Recommended Career</h2>
        <br>
        <h1>${selectedCareer || "Software Developer"}</h1>
        <br>
        <p>Based on your answers, this career suits you best.</p>
    `;
}