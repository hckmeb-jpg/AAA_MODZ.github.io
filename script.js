// Encoded Links
const joinLink =
atob("aHR0cHM6Ly90ZWxlZ3JhbS5tZS9BQUFfTU9EWjE=");

const accessLink =
atob("aHR0cHM6Ly90ZW1wcm9yYXkuc3R1ZHlzdGFyay5pbi9pbmRleC5waHA=");

let joined = false;

// JOIN FUNCTION
function joinChannel(){

  window.open(joinLink,'_blank');

  document.getElementById("status").innerText =
  "Checking join status...";

  setTimeout(()=>{

    joined = true;

    document
    .getElementById("accessBtn")
    .classList.add("enabled");

    document.getElementById("status").innerText =
    "Access unlocked ✅";

  },3000);
}

// ACCESS FUNCTION
function openAccess(){

  if(joined){
    window.location.href = accessLink;
  }

}
