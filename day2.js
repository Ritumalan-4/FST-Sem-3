//callback function
function hello(n1,n2,callback){
    console.log("Hello World");
    callback();
}
let a=10;
let b=20;
console.log(hello(a,b,sayHi));
console.log(hello(a,b,SayHello));
console.log(hello(a,b,function(){
    console.log("callback is calling");
}));
function sayHi(){
    console.log("callback function");
}
sayHi();
function SayHello(){
    console.log("this is 2nd callback function");
}
SayHello();