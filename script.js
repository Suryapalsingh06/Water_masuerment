let smallcups = document.querySelectorAll(".cup-small");
let percent = document.querySelector(".percentage");
let reminders = document.querySelector(".remained");
let liters = document.getElementById("liters");

smallcups.forEach((cup,idx)=>{
    console.log("first cup",cup)
    // cup.addEventListener('click', () => highlightCups(idx))
    cup.addEventListener("click",()=>handleBigcup(idx))
})

function handleBigcup (idx){
    
  if (idx===7 && smallcups[idx].classList.contains("full")) idx--;
    // Agar clicked cup full hai aur uska next wala full nahi hai → iska matlab dobara click kiya → ek step peeche
    else if(smallcups[idx].classList.contains('full') && !smallcups[idx].nextElementSibling.classList.contains('full')) {
        idx--
    }
    smallcups.forEach((cup,idx2)=>{
        if(idx2<=idx){
            cup.classList.add("full")
        }else{
            cup.classList.remove("full")
        }
    })
    
    UpdateBigCup()
}

function UpdateBigCup (){
    const fullcups = document.querySelectorAll(".cup-small.full").length;
    const totalcups = smallcups.length;
    console.log("fullcups",fullcups)
    console.log("totalcups",totalcups)

    if (fullcups === 0){
        percent.style.visibility ="hidden";
        percent.style.height = 0;
    } else {
        percent.style.visibility ="visible";
        percent.style.height = `${(fullcups / totalcups) * 330}px`
        percent.innerText = `${(fullcups / totalcups) * 100}%`
    }

    if (fullcups === totalcups){
        reminders.style.visibility ="hidden";
        reminders.style.height = 0;
    } else {
        reminders.style.visibility ="visible"
        liters.innerText = `${2 - (250 * fullcups / 1000)}L`
    }

}