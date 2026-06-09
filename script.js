openPage("home");

function openPage(name){

    let pages=document.getElementsByClassName("page");

    for(let i=0;i<pages.length;i++){
        pages[i].style.display="none";
    }

    document.getElementById(name).style.display="block";
}

function predict(){

    let area=document.getElementById("area").value;
    let bed=document.getElementById("bed").value;
    let bath=document.getElementById("bath").value;

    if(area==""||bed==""||bath==""){
        document.getElementById("answer").innerHTML=
        "Please enter all values.";
        return;
    }

    let price=
    area*100+
    bed*60000+
    bath*35000;

    document.getElementById("answer").innerHTML=
    "🏡 Estimated Price: ₹ "+
    Number(price).toLocaleString();
}

let colors=[
"#667eea",
"#ff758c",
"#43cea2",
"#fc4a1a"
];

let i=0;

setInterval(function(){

document.body.style.background=
colors[i];

i++;

if(i==colors.length){
    i=0;
}

},4000);