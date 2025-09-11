class questions{
constructor(questionid,questiontitle,answer1,answer2,answer3,correct){

    this.id=questionid;
    this.title=questiontitle;
    this.choose1=answer1;
    this.choose2=answer2;
    this.choose3=answer3;
    this.correct=correct;
}

}












var q1=new questions("q1","What does HTML stand for?","Hyper Text Markup Language"," High Text Machine Language","Hyperlinks and Text Markup Language","Hyper Text Markup Language");
var q2=new questions("q2","Which tag is used to make a paragraph in HTML?","p","h1","br","p");
var q3=new questions("q3"," Which tag is used to display an image?","img","src","image","img");



var stored=[q1,q2,q3];
var output="";
for(i of stored){

    output+=`
    <div class="quesition">

        <h2>${i.id}:${i.title}</h2>
    <input type="radio" name="${i.id}" value="${i.choose1}">${i.choose1}
    <input type="radio" name="${i.id}" value="${i.choose2}">${i.choose2}
    <input type="radio" name="${i.id}" value="${i.choose3}">${i.choose3}

    </div>
    `;

}

document.getElementById("questions").innerHTML = output;



function showResult() {
    var score = 0;
    for (var j of stored) {
        var useranswer = document.querySelector(`input[name="${j.id}"]:checked`);
        if (useranswer && useranswer.value == j.correct) {
            score++;
        }
    }
   
    if (document.forms["form1"]) document.body.removeChild(document.forms["form1"]);
    if (document.getElementById("timer")) document.body.removeChild(document.getElementById("timer"));
    var result = document.getElementById("result");
    result.innerHTML = "Score is: " + score;
    result.classList.add("result");
}

var time = 300;
var timer = setInterval(function () {
    time--;
    var min = Math.floor(time / 60);
    var sec = time % 60;
    document.getElementById("timer").innerHTML = min + ":" + (sec < 10 ? "0" + sec : sec);

    if (time <= 0) {
        clearInterval(timer);
        showResult(); 
    }
}, 1000);

document.forms["form1"].addEventListener("submit", function (e) {
    e.preventDefault();
    clearInterval(timer); 
    showResult();
});





