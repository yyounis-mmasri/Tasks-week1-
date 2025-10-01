const colorsArray = ["yellow", "red", "turquoise", "green", "blue"]
//1   
const filterarray= colorsArray.filter(c=>c.length>5);
console.log(filterarray);
//2-a
const capitalarr= [];
colorsArray.forEach(c=>capitalarr.push(c.toUpperCase()));
console.log(capitalarr);
//2-b
const capitalmap = colorsArray.map(c => c.toUpperCase());
console.log(capitalmap);
//3
const colorlength = colorsArray.map(c=>c.length)
console.log(colorlength);
//4
const ifR= colorsArray.some(c=>c.includes("r"));
console.log(ifR);
//5
const more3 = colorsArray.every(c=>c.length>3);
console.log(more3);
//6
const concatenated = colorsArray.reduce((acc, cur, i) => i === 0 ? cur :  acc + "," + cur, "");
console.log(concatenated);
//7
const find = colorsArray.find(c=>c.startsWith("g"));
console.log(find);