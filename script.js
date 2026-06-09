showPage("home");

function showPage(page){

    let pages=document.getElementsByClassName("page");

    for(let i=0;i<pages.length;i++){
        pages[i].style.display="none";
    }

    document.getElementById(page).style.display="block";
}

function predictPrice(){

    let area=document.getElementById("area").value;
    let bed=document.getElementById("bed").value;
    let bath=document.getElementById("bath").value;

    if(area=="" || bed=="" || bath==""){
        document.getElementById("result").innerHTML=
        "Please enter all details.";
        return;
    }

    let price=
    (area*120)+
    (bed*50000)+
    (bath*30000);

    document.getElementById("result").innerHTML=
    "🏠 Estimated House Price : ₹ "+
    Number(price).toLocaleString();
}

window.onload=function(){
    alert("Welcome to House Price Prediction Project");
}