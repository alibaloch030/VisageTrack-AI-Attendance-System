
function checkSession(){
 if(localStorage.getItem('loggedIn')!=='true'){
   window.location='auth.html';
 }
}
