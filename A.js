console.log("====Variables====");

var text="Mohit";
console.log(text); 

console.log("/n===== IF ELSE====");

var a=40;
var b=30;

if(a<b){
    console.log("A is greater,vakue of A=",a);
}
else{
    console.log("B is greater,value of B=",b);
}

function abes(){
    console.log("MOHIT");
    console.log("AIML 1");
}

abes();
abes();

function greet (fname,lname){
console.log("Hello",fname,lname);
}
greet("Mohit","jangra");
greet("Mayank","Sir");

function add(x,y){
return x+y;
}
var result=add(40,90);

console.log("Sum=",result);

//Default arguments
//-------------------------

console.log("/n==== Default Arguments ====");

function fullName(fname="ABES",lname="Engineering Collage"){
    return fname+" "+lname;
}
console.log(fullName());

console.log(fullName("Utkarsh","dixit"));

function totalmarks(math,science,english){
    return math+english+science;
}

function percentage(total){
    return(total/300)*100;
}
var total=totalmarks(80,76,54);

console.log("Total Marks=",total);
console.log("Percentage=",percentage(total)+"%");

console.log("/n====While====")
