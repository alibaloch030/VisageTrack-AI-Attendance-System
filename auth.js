
function login(){
 const u=document.getElementById('u').value;
 const p=document.getElementById('p').value;
 if(u==='admin' && p==='1234'){
   localStorage.setItem('loggedIn','true');
   window.location='dashboard.html';
 } else alert('Invalid Login');
}
