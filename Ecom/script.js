//------Toggle for Menu-------

var MenuItems=document.getElementById('MenuItems');
MenuItems.style.maxHeight="0px";

	function menutoggle() {
		if(MenuItems.style.maxHeight=="0px")
		{
			MenuItems.style.maxHeight="200px";
		}
		else
		{
			MenuItems.style.maxHeight="0px";
		}
		
	}



//----------Slide show---------

var slideIndex = 0;
showSlides();

function showSlides() {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}    
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
  setTimeout(showSlides, 2000); // Change image every 2 seconds
}



//login form

function openLoginForm(){
  document.body.classList.add("showLoginForm");
}
function closeLoginForm(){
   document.body.classList.remove("showLoginForm");
}
//reg form
function openRegForm(){
  document.body.classList.add("showRegForm");
}
function closeRegForm(){
   document.body.classList.remove("showRegForm");
}
//pass form
function openPassForm(){
  document.body.classList.add("showPassForm");
}
function closePassForm(){
  document.body.classList.remove("showPassForm");
}

//help form
function openHelpForm(){
  document.body.classList.add("showHelpForm");
}
function closeHelpForm(){
  document.body.classList.remove("showHelpForm");
}
function allLetter(inputtxt){
      var letters = /^[A-Za-z]+$/;
      if(inputtxt.match(letters))
      {
      return true;
      }
      else
      {
      return false;
      }
}

function ValidateEmail(inputText)
{
let mailformat = /^\s*[\w\-\+_]+(\.[\w\-\+_]+)*\@[\w\-\+_]+\.[\w\-\+_]+(\.[\w\-\+_]+)*\s*$/;
if(inputText.match(mailformat))
{
return true;
}
else
{
return false;
}
}

function ValidateMob(inputText){
  let mobformat= /^[1-9]{1}[0-9]{9}$/;
  if(inputText.match(mobformat))
    {
       return true;
    }
    else
    {
       return false;
    }
}
function ValidateName(inputText){
  let nameformat=/^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/;
  if(inputText.match(nameformat))
    {
       return true;
    }
    else
    {
       return false;
     }
}


const login=document.getElementById("login");
login.onclick=function(){
  var name=document.getElementById("username").value;
  if(ValidateEmail(name)){
      document.body.classList.remove("showLoginForm");
      document.getElementById("username").value=" ";
      document.getElementById("password").value=" ";
      alert("Welcome, "+name+"!! \n  \n Good Day!!!");
  }else{
      document.getElementById("username").value=" ";
      document.getElementById("password").value=" ";
      alert("You have entered an invalid email address!")
  }
}

//Register


const register = document.getElementById("register");
register.onclick = function(){
  let name=document.getElementById("name").value;
  let email=document.getElementById("emailreg").value;
  let mob=document.getElementById("mob").value;
  if(ValidateEmail(email)){
    if(ValidateName(name)){
      if (ValidateMob(mob)) {
        document.body.classList.remove("showRegForm");
        document.getElementById("name").value=" ";
        document.getElementById("mob").value="";
        document.getElementById("password-reg").value=" ";
        document.getElementById("emailreg").value="";
        alert("Welcome, "+name+"!! \n  \nYour Username is \n"+email+"!!!");
      } else {
        alert("You have entered an invalid Mobile Number!");
        document.getElementById("mob").value="";
        document.getElementById("password-reg").value=" ";
      }
    }else{
        document.getElementById("name").value=" ";
        document.getElementById("mob").value="";
        document.getElementById("password-reg").value=" ";
        alert("You have entered an invalid Name!");
    }
      
  }else{
    document.getElementById("name").value=" ";
    document.getElementById("mob").value="";
    document.getElementById("password-reg").value=" ";
    document.getElementById("emailreg").value="";
      alert("You have entered an invalid email address!")
  }
}

//Handle form
function HandleLoginForm(){
  closeRegForm();
  openLoginForm();
}
function HandleRegForm(){
  openRegForm();
  closeLoginForm();
}

function PassForm(){
  closeRegForm();
  closeLoginForm();
  openPassForm();
}
//pass forgot form
const passreset=document.getElementById("passreset");

passreset.onclick = function(){
  const emaillink=document.getElementById("forgotpass").value;
  if(ValidateEmail(emaillink)){
    document.body.classList.remove("showPassForm");
    document.getElementById("forgotpass").value=" ";
    alert("Heyy, "+ emaillink + "!! \n \n Your Password Reset Link Has been Sent to your email !!!");
   }else{
    document.getElementById("forgotpass").value=" ";
    alert("You have entered an invalid email address!")
   }
}

const help=document.getElementById("helpbtn");
help.onclick=function(){
  const emailhelp=document.getElementById("emailhelp").value;
  if(ValidateEmail(emailhelp)){
    document.body.classList.remove("showHelpForm");
    document.getElementById("emailhelp").value=" ";
    alert("Heyy, "+ emailhelp + "!! \n \n WE Send email to you!!!");
   }else{
    document.getElementById("emailhelp").value=" ";
    alert("You have entered an invalid email address!")
   }
}