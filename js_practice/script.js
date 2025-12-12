function add(a,b){
    return a+b;
}

const result= add(3,6);
console.log(result);

let myarray = [10,20,30,40,50];
let myarray2=new Array(5);

let mix=["hello", "world", 1234, [1,2,3,4]];

console.log(myarray.length);

myarray.push(60);
console.log(myarray);

myarray.pop();
console.log("after popping : ", myarray);

myarray.unshift(0);
console.log("add at beginning through unshift : ", myarray);

console.log("remove first element", myarray.shift(), "after shift : ", myarray);

console.log("index of feature : ", myarray.indexOf(50));

console.log("includes or not : ", myarray.includes(10));

console.log("sliced array : ", myarray.slice(1,4));

console.log("splice feature- modifies original array : remove - splice(starting index, number of elements) : ", myarray.splice(0,4));

// console.log("splice feature- modifies original array : add -  ", myarray.splice(0, 4, "new"));

let a= ["a"];
let b= ["n"];
console.log("concat feature : ", a.concat(b));

console.log("looping");
for(let i = 0; i < myarray.length; i++){
    console.log(myarray[i]);
}

for(let item of myarray){
    console.log(item);
}

console.log("foreach loop");
myarray.forEach((item) => console.log(item));


