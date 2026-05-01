const downloadBtns = document.querySelector(".download");

downloadBtns.addEventListener("click", (e)=>{
    let btn = e.target;
    
    if(btn.id==="download-ios"){
        alert("Download for IOS coming soon");
    }
    else{
        alert("Download for Mac coming soon")
    }
})