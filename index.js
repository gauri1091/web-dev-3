console.log("Hello world")
let age=19;
if(age>=18)
    console.log("elegible")
else
    console.log("not elegible")
graduate=true
branch="ECE"
if(graduate==graduate){
    if(branch=="EE")
    {
        console.log("elegible")

    }
    else{
        console.log("not elegible")
    }
}
else{
    console.log("not eligible")
}
for (let i = 0; i <= 3; i++) {
    let row = "";
    for (let j=0;j<=i; j++) {
        row += "*";
    }
    console.log(row);
}
function greet(){
    console.log("Helllo")
}
greet()
//arrow functions
const isVote=(age)=>{
if(age>=18)
    console.log("elegible")
else
    console.log("not elegible")
}
isVote(50)