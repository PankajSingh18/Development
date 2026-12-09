//Topic 4: array push pop shift unshift splice slice
let arr = [34, 56, 77, "abc", 13.7, "end"];
console.log("Before", arr);
arr.push(12);
arr.push(39);
console.log("After push()", arr);
arr.pop();
arr.pop();
console.log("After pop()", arr);
arr.shift();
arr.shift();
console.log("After shift()", arr);
arr.unshift("wow");
arr.unshift("new");
console.log("After unshiftshift()", arr);
arr.splice(3, 2);
//index, kitne element s remove krne hai element
console.log("After splice()", arr);
//adding in middle
arr.splice(3, 0, "new");
console.log("After splice(3,0,new)", arr);
let x = arr.slice(2, 4);
console.log("After slice(2,3)", x);
