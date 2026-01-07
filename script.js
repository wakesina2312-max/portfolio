// ---------- Theme Toggle ----------
const themeBtn = document.getElementById("themeBtn");
if(localStorage.getItem("theme")==="dark"){ document.body.classList.add("dark"); themeBtn.textContent="Light Mode"; }
themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){ localStorage.setItem("theme","dark"); themeBtn.textContent="Light Mode"; }
    else{ localStorage.setItem("theme","light"); themeBtn.textContent="Dark Mode"; }
});

// ---------- Education Table Sort ----------
function sortTable(){
    const table=document.getElementById("eduTable");
    const tbody=table.tBodies[0];
    Array.from(tbody.rows).sort((a,b)=>{
        const yearA=parseInt(a.cells[3].textContent.split("-")[0]);
        const yearB=parseInt(b.cells[3].textContent.split("-")[0]);
        return yearA-yearB;
    }).forEach(row=>tbody.appendChild(row));
}

// ---------- Typing Effect ----------
const texts=["Aspiring Software Engineer","Frontend Web Developer"];
const typingElement=document.getElementById("typing-text");
let textIndex=0,charIndex=0,isDeleting=false;
function typeEffect(){
    const currentText=texts[textIndex];
    if(!isDeleting){ typingElement.textContent=currentText.slice(0,charIndex+1); charIndex++;
        if(charIndex===currentText.length){ setTimeout(()=>isDeleting=true,1200); }
    } else{ typingElement.textContent=currentText.slice(0,charIndex-1); charIndex--;
        if(charIndex===0){ isDeleting=false; textIndex=(textIndex+1)%texts.length; }
    }
    setTimeout(typeEffect,isDeleting?50:120);
}
typeEffect();

// ---------- Feedback Form ----------
document.querySelector(".contact-form").addEventListener("submit",function(e){
    if(!document.querySelector('input[name="rating"]:checked')){
        e.preventDefault();
        alert("Please rate us before submitting.");
    }
});

// ---------- Toggle CV ----------
function toggleCV(){
    const cv=document.getElementById("cvContainer");
    cv.style.display=cv.style.display==="none"?"block":"none";
}
function filterTable(level) {
    const rows = document.querySelectorAll("#eduTable tbody tr");

    rows.forEach(row => {
        const cellText = row.cells[0].textContent;

        if (level === "all" || cellText === level) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

let asc = true;

function sortTable() {
    const rows = [...document.querySelectorAll("#eduTable tbody tr")];

    rows.sort((a, b) => {
        const y1 = +a.cells[3].textContent.split("-")[0];
        const y2 = +b.cells[3].textContent.split("-")[0];
        return asc ? y1 - y2 : y2 - y1;
    });

    rows.forEach(r => r.parentNode.appendChild(r));
    asc = !asc;
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // stop page reload

    document.getElementById("successMsg").style.display = "block";
    this.reset();
});


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const msg = document.getElementById("successMsg");
    msg.style.display = "block";

    this.reset();

    setTimeout(() => {
        msg.style.display = "none";
    }, 3000); // disappears after 3 seconds
});



