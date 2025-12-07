"use strict";
// datatypes of 
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
require("./Symbol");
//!---Boolean-----
var isActive = false;
console.log("iS ACTIVE: ", isActive);
//?-------Number ---- 
var no1 = 11;
console.log(no1);
var no2 = 0xf00d;
console.log(no2);
var binary = 10;
console.log(binary);
var octal = 374;
console.log(octal);
var float = 3.14;
console.log(float);
//!----String ---- 
var color1 = 'blue';
console.log("Color1  :", color1);
var color2 = "red";
console.log("Color 2 : ", color2);
var age = 21;
console.log("Age is ", age);
var username = 'Mahesh';
var makesentence = "my name is ".concat(username, " and my age is ").concat(age + 1);
console.log(makesentence);
//!--- Bignint : reprsents the 2^53 - 1  snst put n at last
// const adhar:bigint=(123412331233287327n);
// console.log("Adhar no",adhar);
//!------Symbol -------------
var key1 = Symbol("id");
var key2 = Symbol("id");
console.log(key1);
console.log(key2);
//!------------ To hidden properties------------
var secret = Symbol();
var person = (_a = {
        name: "Om"
    },
    _a[secret] = "my seret key",
    _a);
console.log(person);
console.log(person[secret]);
