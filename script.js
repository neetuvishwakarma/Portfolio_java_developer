const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mainNav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

const launcher=document.getElementById('assistantLauncher');
const panel=document.getElementById('assistantPanel');
const close=document.getElementById('assistantClose');
const messages=document.getElementById('chatMessages');
const form=document.getElementById('chatForm');
const input=document.getElementById('chatInput');
function toggleAssistant(open){panel.classList.toggle('open',open);panel.setAttribute('aria-hidden',String(!open));if(open)input.focus()}
launcher.addEventListener('click',()=>toggleAssistant(!panel.classList.contains('open')));
close.addEventListener('click',()=>toggleAssistant(false));
function addMessage(text,kind){const el=document.createElement('div');el.className='message '+(kind==='user'?'user-message':'bot-message');el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight}
function answer(q){
 const s=q.toLowerCase();
 if(/skill|technolog|stack|java|spring|react/.test(s))return "Neetu's résumé lists Java, SQL, HTML, CSS and JavaScript; Spring Boot, React.js and RESTful APIs; Git, GitHub, IntelliJ, VS Code, Docker and Maven; plus data structures, OOP and Agile. Python, MySQL and MongoDB also appear in her project or experience background.";
 if(/movie|keycloak|authentication/.test(s))return "The Movie Web App (Oct 2024–Mar 2025) is a full-stack project using Spring Boot REST APIs and React.js. It includes authentication and role-based access control using Keycloak and OpenID Connect.";
 if(/music|player|machine learning|logistic/.test(s))return "The Music Player Web App (Jan–Apr 2024) uses HTML, CSS and JavaScript for playback, playlists, audio controls and progress tracking. It also integrates a Python Logistic Regression model that recommends songs using skip rate and play duration.";
 if(/education|college|degree|cgpa|study/.test(s))return "Neetu completed a B.Tech in Computer Science (AI & ML) at Lakshmi Narain College of Technology University from November 2021 to May 2025, with a CGPA of 8.01.";
 if(/experience|work|intern|damani|krutanic/.test(s))return "Neetu has experience as an SEO Analyst at Damani Consulting Services and completed a Web Development Internship at Krutanic Solution, working with HTML, CSS, JavaScript, Bootstrap, MongoDB and backend technologies.";
 if(/certificate|certification|course/.test(s))return "Her listed certifications are Cisco Networking Academy's Introduction to Cybersecurity, Samatrix.io's Data Analysis using Python, and IBM's Python for Data Science, AI & Development.";
 if(/contact|email|phone|hire|connect/.test(s))return "You can contact Neetu at neetuvishwakarma555@gmail.com or +91 7067170699. Use the Contact section to send an email.";
 if(/who|about|introduce|neetu/.test(s))return "Neetu Vishwakarma is a Computer Science (AI & ML) graduate focused on Java software development. Her portfolio highlights full-stack development, frontend work and a practical interest in machine learning.";
 return "I can answer questions about Neetu's Java and web skills, Movie Web App, Music Player Web App, education, experience or certifications. Try asking about one of those topics.";
}
function send(q){const clean=q.trim();if(!clean)return;addMessage(clean,'user');input.value='';setTimeout(()=>addMessage(answer(clean),'bot'),250)}
form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
document.querySelectorAll('.quick-questions button').forEach(b=>b.addEventListener('click',()=>send(b.dataset.question)));
