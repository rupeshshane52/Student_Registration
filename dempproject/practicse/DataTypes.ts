// datatypes of 



//!---Boolean-----
let isActive:boolean = false;
console.log("iS ACTIVE: ",isActive);


//?-------Number ---- 
let no1:number = 11;
console.log(no1);

let no2:number = 0xf00d;
console.log(no2);

let binary:number = 0b1010;
console.log(binary);

let octal:number = 0o566;
console.log(octal);

let float:number=3.14;
console.log(float);


//!----String ---- 

let color1:string = 'blue';
console.log("Color1  :",color1);

let color2:string = "red";
console.log("Color 2 : ",color2);

let age :number=21;
console.log("Age is ",age);

let username:string ='Mahesh'; 
let makesentence:string=`my name is ${username} and my age is ${age+1}`;
console.log(makesentence);


//!--- Bignint : reprsents the 2^53 - 1  snst put n at last
// const adhar:bigint=(123412331233287327n);
// console.log("Adhar no",adhar);


//!------Symbol -------------
const key1 = Symbol("id");
const key2 = Symbol("id");
console.log(key1);
console.log(key2);


//!------------ To hidden properties------------

 const secret = Symbol();

 const person = {
     name:"Om",
     [secret]:"my seret key" };

 console.log(person);
 console.log(person[secret]);


 //!--- Arrays of a number
 let no:number[] = [122 ,222 ,333];
 console.log('Arrays of no  ',no);




 // !--- Function Add

function add(a:number,b:number)
{
    return a+b;
}

console.log("Addition is ",add(10,11));



const userinfo={
    name:"Abc",
    age:23,
    city:"qqqq"
}

console.log(userinfo.name);
console.log(userinfo.age);
console.log(userinfo.city);
//console.log(userinfo.fff);   // when we not define and acces it  they show the // !-- undefined---


//!---- any
let no3:any=2233;
console.log(no3);


//!------Unknown
function procesValue(value:unknown){
    if(typeof value === 'string')
    {
        console.log(value.toUpperCase());
    }
    else if(Array.isArray(value))
    {
        console.log(value.length);
    }
}
 console.log(procesValue('asakak'));

// function throwError(meassage:string):never{
//     throw new Error(meassage);
// }

// throwError("This is the error ");



;

// let  currentDirection  = CardinalDirections.East;
// console.log(currentDirection) ;


interface Rectangle{
    height:number,
    width: number
        
}

interface Colorectangle extends Rectangle
{
    color:string
}

const colorectangle:
Colorectangle={
    height:20,
    width:30,
    color:"red"
}

console.log(colorectangle);


//!------ Union  : to add a value more tah  1 data type

function printCode(code:string|number)
{
    console.log(`my stattus code is ${code}`);
}
printCode('202');
printCode(200);