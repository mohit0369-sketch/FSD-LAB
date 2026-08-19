let str="Welcome to jungle";
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str);


//3.charAt
console.log("3 character is :",str.charAt(4));



//4.last index
let java="javascript";
console.log("last index of java :",str.indexOf(java))


//slicing
let message="Helloguys";
console.log("Slice=",message.slice(0,5))


//split 
let data ="HTML,CSS,Javascript";
let result=data.split(",");
console.log("Split",result);


//replace 
let text="I love Java";
console.log(text.replace("Java","Javascript"));


//includes
let name=("CSS,CAT,RAT")
console.log(name.includes("CSS"));

//Array Object
console.log("/n======Array Methods======")

let numbers=[10,20,30,40,50];
console.log(numbers);

numbers.unshift(5);
console.log("After Unshift =",numbers);

numbers.shift()
numbers.shift()
console.log("After Shift=",numbers);


//date
let date=new Date();
console.log(date);
console.log("Year :",date.getFullYear());
console.log("Month :",date.getMonth()+1);
console.log("Date :",date.getDate());
console.log("Time",date.getHours(),":",date.getMinutes());


let arr=[1,2,4,7,9,7];
//Minimum Value
console.log("Min",Math.min(...arr));

//Maximum Value
console.log("Max",Math.max(...arr));

//Round
console.log("Round",Math.round(7.6));

//