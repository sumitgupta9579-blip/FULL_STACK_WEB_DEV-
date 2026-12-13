// console.log("Hello world")

function table( n ){
    for(let i=1;i<=10;i++){
        console.log(i*n);
    }
}
// table(5);
// console.log()
// table(12);

const printname = function(name){
    console.log(name)
}
// printname("sumit");


const greeting = (name) => {
    console.log("Hii",name);
}
// greeting("Hello")


const thirdway = (name) => {
    return `Hii , ${name}`;
};

// console.log(thirdway("Khusboo"))


const college = (name) => `Hello , ${name}`

// console.log(college("Vivek"))


let min = 1;
let max = 6;
// console.log(Math.floor(Math.random() * ( max - min + 1 ))) + min;

function f1(cb){
    cb()
    console.log("calling from f1 function ")
}

function f2(){
    console.log("Hello f2 fun")
}

// f2()

f1(f2)



