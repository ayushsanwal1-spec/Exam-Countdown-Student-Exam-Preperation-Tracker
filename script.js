import { db } from "./firebase.js";
import {
 collection, addDoc, onSnapshot, doc, updateDoc, deleteDoc, setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let tasks = [];
let dailyTasks = [];
let examData = {};

/* EXAM */
window.saveExam = async function(){
 let name = ename.value;
 let date = edate.value;
 if(!name || !date) return;

 await setDoc(doc(db, "exam", "main"), {name, date});
};

/* SUBJECT */
window.addTask = async function(){
 let sub = document.getElementById("sub").value;
 let top = document.getElementById("top").value;

 if(!sub || !top) return;

 await addDoc(collection(db,"tasks"),{
  sub, topic:top, done:false
 });

 sub.value=""; top.value="";
};

window.toggleTask = async function(id, current){
 await updateDoc(doc(db,"tasks",id),{
  done: !current
 });
};

window.deleteTask = async function(id){
 await deleteDoc(doc(db,"tasks",id));
};

/* DAILY */
window.addDaily = async function(){
 let val = document.getElementById("dailyInput").value;
 if(!val) return;

 await addDoc(collection(db,"daily"),{
  task:val, done:false
 });

 dailyInput.value="";
};

window.toggleDaily = async function(id, current){
 await updateDoc(doc(db,"daily",id),{
  done: !current
 });
};

/* REALTIME */
onSnapshot(collection(db,"tasks"), snap=>{
 tasks=[];
 snap.forEach(doc=>tasks.push({id:doc.id,...doc.data()}));
 render();
});

onSnapshot(collection(db,"daily"), snap=>{
 dailyTasks=[];
 snap.forEach(doc=>dailyTasks.push({id:doc.id,...doc.data()}));
 render();
});

onSnapshot(doc(db,"exam","main"), d=>{
 if(d.exists()){
  examData=d.data();
  renderExam();
 }
});

/* RENDER */
function render(){
 let list = document.getElementById("list");
 let dlist = document.getElementById("dlist");
 let p = document.getElementById("p");

 list.innerHTML="";
 dlist.innerHTML="";

 let done=0;

 tasks.forEach(t=>{
  if(t.done) done++;

  list.innerHTML+=`
  <div class="task">
   <div>
    <input type="checkbox" ${t.done?"checked":""}
     onchange="toggleTask('${t.id}',${t.done})">
    ${t.sub} - ${t.topic}
   </div>
   <button onclick="deleteTask('${t.id}')">X</button>
  </div>`;
 });

 dailyTasks.forEach(d=>{
  dlist.innerHTML+=`
  <div class="task">
   <input type="checkbox" ${d.done?"checked":""}
    onchange="toggleDaily('${d.id}',${d.done})">
   ${d.task}
  </div>`;
 });

 let percent = tasks.length ? Math.round(done/tasks.length*100):0;
 p.style.width=percent+"%";
 p.innerText=percent+"%";
}

/* EXAM */
function renderExam(){
 exam.innerText="Exam: "+examData.name;

 let days=Math.ceil((new Date(examData.date)-new Date())/86400000);
 if(days<0) days=0;

 cd.innerText="Days Left: "+days;
}