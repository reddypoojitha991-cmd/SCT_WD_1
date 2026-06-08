showPage("home");

function showPage(pageId){

    let pages=document.getElementsByClassName("page");

    for(let i=0;i<pages.length;i++){
        pages[i].style.display="none";
    }

    document.getElementById(pageId).style.display="block";
}

function predictPrice(){

    let area=parseInt(document.getElementById("area").value);
    let bed=parseInt(document.getElementById("bed").value);
    let bath=parseInt(document.getElementById("bath").value);

    if(!area || !bed || !bath){
        document.getElementById("result").innerHTML=
        "Please enter all details.";
        return;
    }

    let price=(area*120)+(bed*50000)+(bath*30000);

    document.getElementById("result").innerHTML=
    "Estimated House Price: ₹ "+price.toLocaleString();
}