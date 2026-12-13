/* ===== EDIT YOUR CONTENT HERE — the page rebuilds itself from this block ===== */
const DATA = {
  links: {
    photo: "assets/ramesh-profile.webp",
    resume: "assets/Ramesh_Donga_Resume.pdf",
    linkedin: "https://www.linkedin.com/in/ramesh-donga/",
    github: "https://github.com/",            // ← put your exact GitHub profile URL here
    email: "dongaramesh.it@gmail.com",
    phone: "+919848262094"
  },
  stats: [["2+","Years experience"],["70K+","Records handled"],["10+","Dashboards built"]],
  skills: [
    ["Data Analytics","Data cleaning · EDA · Validation · KPI reporting · Visualization · Statistical analysis"],
    ["Excel & BI","Advanced Excel · PivotTables · Power Query · XLOOKUP · Power BI · Data modelling"],
    ["SQL & Databases","SQL · MySQL · Joins · CTEs · Window functions · Subqueries · Views · DBMS"],
    ["Python","Fundamentals · OOP · Functions · Data structures · Git & GitHub"],
    ["Python Libraries","NumPy · Pandas · Matplotlib · Seaborn · Data manipulation · EDA"],
    ["AI, ML & Deep Learning","Regression · Decision trees · SVM · Clustering · ANN · CNN · RNN · TensorFlow / PyTorch basics"],
    ["Generative AI","LLM concepts · Prompt engineering · RAG fundamentals · LangChain fundamentals"],
    ["Ways of Working","Problem solving · Critical thinking · Process improvement · Communication · Teamwork"]
  ],
  experience: [
    {date:"SEP 2026 — PRESENT",role:"AI Technocrat Trainee",org:"Indian Institute of Technology (IIT) Dharwad",current:true,points:[
      "Training in AI, machine learning, Python programming and data science.",
      "Practising data processing, analysis, visualization and AI applications with Python.",
      "Learning linear regression, decision trees, SVM and clustering.",
      "Exploring neural networks and deep learning through practical work and OJT."]},
    {date:"AUG 2025 — JUN 2026",role:"MIS Analyst",org:"Global Connect Technologies Pvt. Ltd.",points:[
      "Prepared 100+ daily, weekly and monthly MIS reports using Excel, SQL and Power BI.",
      "Cleaned and validated 70,000+ records, reporting 99% data accuracy.",
      "Developed 10+ interactive dashboards and cut report preparation time by 40%.",
      "Optimized SQL queries and automated recurring reports to reduce manual effort."]},
    {date:"MAR 2024 — JUN 2025",role:"Data Analyst Intern",org:"Tekworks Solutions Pvt. Ltd.",points:[
      "Cleaned and transformed 30,000+ records using SQL, Excel, Python and Power BI.",
      "Built 5+ Power BI dashboards and automated weekly MIS reports.",
      "Performed exploratory and statistical analysis to identify business trends.",
      "Used SQL joins, CTEs and window functions for extraction and analysis."]}
  ],
  projects: [
    {kicker:"BUSINESS INTELLIGENCE",title:"Sales Performance Analytics Dashboard",metrics:[["50K+","Transactions"],["$1.2M","Total sales"]],
     text:"Analysed 50,000+ retail transactions to surface revenue trends, product performance, customer segments and regional insights in an interactive Power BI dashboard.",
     tags:["Power BI","SQL","Excel"],link:""},          // link: "https://github.com/you/repo"
    {kicker:"PEOPLE ANALYTICS",title:"HR Analytics & Employee Attrition",metrics:[["1,500+","Employees"],["16.8%","Attrition"]],
     text:"Explored workforce distribution, department trends and attrition patterns to identify drivers such as salary bands and overtime.",
     tags:["Power BI","Excel","SQL"],link:""},
    {kicker:"DATABASE DESIGN",title:"Student Database Management System",metrics:[["10K+","Records"],["3NF","Normalized"]],
     text:"Designed normalized relational tables and SQL queries for structured storage, retrieval and business-style reporting.",
     tags:["SQL","Excel","DBMS"],link:""}
  ],
  education: [
    ["2023","Bachelor of Technology","Computer Science & Engineering — JNTU Kakinada (JNTUK)","CGPA: 6.86"],
    ["IN PROGRESS","AI Technocrat Training","Indian Institute of Technology (IIT) Dharwad",""]
  ],
  certs: [["Introduction to Internet of Things","NPTEL · IIT Kharagpur"],["Microsoft Excel","Advanced"],["Power BI Fundamentals",""]],
  languages: ["English","Telugu","Hindi"]
};
/* ===== rendering (no need to edit below) ===== */
const $=s=>document.querySelector(s),L=DATA.links,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll("[data-link]").forEach(el=>{const k=el.dataset.link,v=L[k];
 if(k==="photo")el.src=v;else if(k==="email")el.href="mailto:"+v;
 else if(k==="phone"){el.href="tel:"+v;el.textContent=v.replace(/^\+91(\d{5})(\d{5})$/,"+91 $1 $2")}else el.href=v});
$("#mail").textContent=L.email;$("#year").textContent=new Date().getFullYear();
$("#stats").innerHTML=DATA.stats.map(([a,b])=>`<article class="tile stat"><b class="count">${a}</b><span>${b}</span></article>`).join("");
$("#skills-grid").innerHTML=DATA.skills.map(([t,d])=>`<article class="tile rv"><h3>${t}</h3><div class="chips">${d.split(" · ").map(x=>`<span>${x}</span>`).join("")}</div></article>`).join("");
$("#timeline").innerHTML=DATA.experience.map(e=>`<article class="tile job rv"><div class="d">${e.date}</div><div><h3>${e.role}${e.current?'<span class="pill">CURRENT</span>':""}</h3><h4>${e.org}</h4><ul>${e.points.map(p=>`<li>${p}</li>`).join("")}</ul></div></article>`).join("");
const wave=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%997;let y=[],p=0;for(let i=0;i<8;i++){p=(p+h*(i+3))%37;y.push(58-i*3-p%24)}return"M0,80 "+y.map((v,i)=>`L${i*50+25},${v}`).join(" ")+" L400,80Z"};
$("#projects-grid").innerHTML=DATA.projects.map((p,i)=>`<article class="tile rv"><div class="pt"><small>PROJECT 0${i+1} · ${p.kicker}</small><svg viewBox="0 0 400 80" preserveAspectRatio="none"><defs><linearGradient id="g${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ec4899"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></linearGradient></defs><path d="${wave(p.title)}" fill="url(#g${i})"/></svg><div class="pm">${p.metrics.map(([v,l])=>`<span><b class="count">${v}</b><small>${l}</small></span>`).join("")}</div></div><div class="pb"><h3>${p.title}</h3><p>${p.text}</p><div class="chips">${p.tags.map(t=>`<span>${t}</span>`).join("")}</div>${p.link?`<a href="${p.link}" target="_blank" rel="noreferrer">View project ↗</a>`:""}</div></article>`).join("");
$("#edu").innerHTML=DATA.education.map(([d,t,o,x])=>`<article class="tile rv"><span>${d}</span><h3>${t}</h3><p>${o}</p>${x?`<p>${x}</p>`:""}</article>`).join("");
$("#certs").innerHTML="<h3 style='margin-bottom:8px'>Certifications</h3>"+DATA.certs.map(([t,s],i)=>`<div class="cert"><i>0${i+1}</i><div>${t}${s?`<small>${s}</small>`:""}</div></div>`).join("");
$("#langs").innerHTML=DATA.languages.map(l=>`<span>${l}</span>`).join("");
/* bars */
const hs=[38,55,46,72,60,88,100];$("#bars").innerHTML=hs.map(h=>`<i style="--h:${h}%"></i>`).join("");
setTimeout(()=>document.querySelectorAll("#bars i").forEach(i=>i.style.height=i.style.getPropertyValue("--h")),400);
/* nav, theme, progress */
const nav=$("#nav"),bg=$("#burger");bg.onclick=()=>bg.setAttribute("aria-expanded",nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.onclick=()=>nav.classList.remove("open"));
$("#theme").onclick=()=>{const r=document.documentElement,l=matchMedia("(prefers-color-scheme:light)").matches,c=r.dataset.theme||(l?"light":"dark");r.dataset.theme=c==="dark"?"light":"dark"};
addEventListener("scroll",()=>{const d=document.documentElement;$("#bar").style.transform=`scaleX(${scrollY/Math.max(1,d.scrollHeight-innerHeight)})`},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&nav.querySelectorAll("a").forEach(a=>a.classList.toggle("act",a.hash==="#"+e.target.id))),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>so.observe(s));
/* reveal + count-up */
document.querySelectorAll(".wrap>h2,.eyebrow,.prose,.cta,.langs,#certs").forEach(e=>e.classList.add("rv"));
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");ro.unobserve(e.target)}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>ro.observe(e));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);
 const m=e.target.textContent.match(/^([^\d]*)([\d,.]+)(.*)$/);if(!m||calm)return;const n=parseFloat(m[2].replace(/,/g,"")),big=m[2].includes(","),t0=performance.now();
 (function f(t){const p=Math.min((t-t0)/1500,1),v=n*(1-Math.pow(1-p,3));e.target.textContent=m[1]+(big?Math.round(v).toLocaleString("en-US"):(m[2].includes(".")?v.toFixed(1):Math.round(v)))+m[3];if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
document.querySelectorAll(".count").forEach(c=>co.observe(c));
/* spotlight + 3D tilt */
if(!matchMedia("(pointer:coarse)").matches&&!calm)document.querySelectorAll(".tile").forEach(t=>{
 t.addEventListener("mousemove",e=>{const r=t.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;t.style.setProperty("--mx",x+"px");t.style.setProperty("--my",y+"px");
  if(t.offsetHeight<460)t.style.transform=`perspective(900px) rotateX(${(.5-y/r.height)*6}deg) rotateY(${(x/r.width-.5)*6}deg) translateY(-3px)`});
 t.addEventListener("mouseleave",()=>t.style.transform="")});
