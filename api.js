const API="http://localhost:5000/api";
let token="";
let currentUser="";

async function registerUser(){
 const username=document.getElementById("username").value;
 const password=document.getElementById("password").value;
 await fetch(API+"/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username,password})});
 alert("Registered! Now login.");
}

async function loginUser(){
 const username=document.getElementById("username").value;
 const password=document.getElementById("password").value;
 const res=await fetch(API+"/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username,password})});
 const data=await res.json();
 token=data.token;
 currentUser=data.username;
 document.getElementById("auth").style.display="none";
 document.getElementById("gameUI").style.display="block";
 loadLeaderboard();
}

async function saveScore(score){
 await fetch(API+"/leaderboard",{method:"POST",headers:{"Content-Type":"application/json","Authorization":token},body:JSON.stringify({username:currentUser,score})});
}

async function loadLeaderboard(){
 const res=await fetch(API+"/leaderboard");
 const data=await res.json();
 const list=document.getElementById("leaderboard");
 list.innerHTML="";
 data.forEach(s=>{
  const li=document.createElement("li");
  li.textContent=s.username+" - "+s.score;
  list.appendChild(li);
 });
}
