const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
if(menuBtn){menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));}

const themeBtn=document.getElementById('themeBtn');
if(localStorage.getItem('theme')==='dark'){document.body.classList.add('dark');if(themeBtn)themeBtn.textContent='☀️';}
if(themeBtn){themeBtn.addEventListener('click',()=>{
document.body.classList.toggle('dark');
const dark=document.body.classList.contains('dark');
localStorage.setItem('theme',dark?'dark':'light');
themeBtn.textContent=dark?'☀️':'🌙';
});}

const filterBtns=document.querySelectorAll('.filter-btn');
const filterCards=document.querySelectorAll('[data-category]');
filterBtns.forEach(btn=>{btn.addEventListener('click',()=>{
filterBtns.forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
const f=btn.dataset.filter;
filterCards.forEach(card=>{
card.classList.toggle('hidden',f!=='all'&&card.dataset.category!==f);
});
});});

const quizData=[
{q:'What is phishing?',options:['A fake message that tries to steal information','A type of computer hardware','A strong password'],answer:0},
{q:'Which password is strongest?',options:['123456','myname2026','Blue!River#42Sky'],answer:2},
{q:'What does two-factor authentication do?',options:['Makes the screen brighter','Adds a second step to prove your identity','Deletes old files'],answer:1},
{q:'You receive an urgent message asking for your password. What should you do?',options:['Reply quickly','Click the link','Ignore it and contact the company directly'],answer:2}
];
let current=0,score=0;
const questionEl=document.getElementById('question');
const optionsEl=document.getElementById('options');
const resultEl=document.getElementById('quizResult');
function showQuestion(){
if(!questionEl)return;
if(current>=quizData.length){
questionEl.textContent='Quiz finished!';
optionsEl.innerHTML='';
resultEl.textContent='Your score is '+score+' out of '+quizData.length+'.';
return;
}
questionEl.textContent=(current+1)+'. '+quizData[current].q;
optionsEl.innerHTML='';
quizData[current].options.forEach((opt,i)=>{
const b=document.createElement('button');
b.className='option';
b.textContent=opt;
b.addEventListener('click',()=>{
if(i===quizData[current].answer)score++;
current++;
showQuestion();
});
optionsEl.appendChild(b);
});
}
showQuestion();

const form=document.getElementById('contactForm');
if(form){form.addEventListener('submit',function(e){
e.preventDefault();
let valid=true;
const name=document.getElementById('name');
const email=document.getElementById('email');
const subject=document.getElementById('subject');
const message=document.getElementById('message');
document.getElementById('nameError').textContent='';
document.getElementById('emailError').textContent='';
document.getElementById('subjectError').textContent='';
document.getElementById('messageError').textContent='';
document.getElementById('formSuccess').textContent='';
if(name.value.trim().length<3){document.getElementById('nameError').textContent='Please enter your full name.';valid=false;}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){document.getElementById('emailError').textContent='Please enter a valid email address.';valid=false;}
if(subject.value===''){document.getElementById('subjectError').textContent='Please choose a subject.';valid=false;}
if(message.value.trim().length<10){document.getElementById('messageError').textContent='Your message must be at least 10 characters.';valid=false;}
if(valid){
document.getElementById('formSuccess').textContent='Thank you, '+name.value.trim()+'! Your message was sent successfully.';
form.reset();
}
});}
