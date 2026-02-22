const hairtypes = ["type3b", "type3c", "type4a", "type4b", "type4c"];
const conditions = ["dry", "oily"];
const density = ["dense", "thin"]; 

let selectedhairtype = null;
let selectedcondition = null;
let selecteddensity = null;

let currentquestion = 1;

const count = {
    "type3b":1, "type3c":1, "type4a":2, "type4b":2, "type4c":2,
    "dry":2, "oily":1,
    "dense":1, "thin":2
}

function selectoption(selectedId){
    hairtypes.forEach(function(id){
        const element = document.getElementById(id);
        if(element){ element.classList.remove("selected"); }
    });
    document.getElementById(selectedId).classList.add("selected");
    selectedhairtype = selectedId;    
}

function selectoption2(selectedId){
    conditions.forEach(function(id){
        const element = document.getElementById(id);
        if(element){ element.classList.remove("selected"); }
    });
    document.getElementById(selectedId).classList.add("selected");
    selectedcondition = selectedId;    
}

function selectoption3(selectedId){
    density.forEach(function(id){
        const element = document.getElementById(id);
        if(element){ element.classList.remove("selected"); }
    });
    document.getElementById(selectedId).classList.add("selected");
    selecteddensity = selectedId;    
}

window.onload = function() {

    document.getElementById("quizbutton").onclick = function() {
        document.getElementById("quizbutton").classList.add("fadeaway");
        document.getElementById("quizheader").classList.add("fadeaway");
        document.getElementById("question1").classList.add("fadein");
        document.querySelector(".selectcontainer").classList.add("fadein");
        document.getElementById("continuebutton").classList.add("fadein");
    }

    hairtypes.forEach(id => {
        document.getElementById(id).onclick = function() { selectoption(id); };
    });

    document.getElementById("continuebutton").onclick = function() {
        if (currentquestion === 1) {
            if (selectedhairtype === null) {
                alert("Please select a hair type!");
            } else {
                document.getElementById("question1").classList.replace("fadein", "fadeaway");
                document.querySelector(".selectcontainer").classList.replace("fadein", "fadeaway");
                
                setTimeout(function() {
                    document.getElementById("question2").classList.add("fadein");
                    document.getElementById("selectcontainer2").style.display = "flex";
                    document.getElementById("selectcontainer2").classList.add("fadein");
                }, 500);

                document.getElementById("dry").onclick = function() { selectoption2("dry"); };
                document.getElementById("oily").onclick = function() { selectoption2("oily"); };
                currentquestion = 2;
            }
        } else if (currentquestion === 2) {
            if (selectedcondition === null) {
                alert("Please select your hair condition!");
            } else {
                document.getElementById("question2").classList.replace("fadein", "fadeaway");
                document.getElementById("selectcontainer2").classList.replace("fadein", "fadeaway");

                setTimeout(function() {
                    document.getElementById("question3").classList.add("fadein");
                    document.getElementById("selectcontainer3").style.display = "flex";
                    document.getElementById("selectcontainer3").classList.add("fadein");
                }, 500);

                document.getElementById("dense").onclick = function() { selectoption3("dense"); };
                document.getElementById("thin").onclick = function() { selectoption3("thin"); };
                currentquestion = 3;
            }
        } else if (currentquestion === 3) {
            if (selecteddensity === null) {
                alert("Please select your hair density!");
            } else {
                let counter = count[selectedhairtype] + count[selectedcondition] + count[selecteddensity];

                document.getElementById("question3").classList.replace("fadein", "fadeaway");
                document.getElementById("selectcontainer3").classList.replace("fadein", "fadeaway");
                document.getElementById("continuebutton").classList.replace("fadein", "fadeaway");

                const inspovids={
                    low:{
                    title: "🪶 Lightweight Styles 🪶",
                    names: ["Flat Twists", "Bantu Knots", "Halo Braid"],
                    vids: ["CDZhnYb1dqI", "Fj_kXxNn4c4", "z2P4y0JgWJk"]
                    },
                    high:{
                        title: "🧴 Moisturizing Styles 🧴",
                        names: ["Knotless Braids", "Mini Twists", "Passion Twists"],
                        vids: ["eS64yozs10U", "tNESB3jjjCw", "IbR9dQSAzO0"]
                    }
                };

            const finalSet = (counter <= 4) ? inspovids.low : inspovids.high;

             setTimeout(function() {
            const resultTitle = document.getElementById("result-title");
            const resultContainer = document.getElementById("resultcontainer");
            
            resultTitle.innerText = finalSet.title;


            for (let i = 1; i <= 3; i++) {
                document.getElementById(`style${i}`).innerText = finalSet.names[i-1];
                document.getElementById(`video${i}`).src = `https://www.youtube.com/embed/${finalSet.vids[i-1]}`;
            }

            resultContainer.style.display = "flex";
            setTimeout(() => resultContainer.classList.add("fadein"), 50);
        }, 500);

             } 
        }
    }
}