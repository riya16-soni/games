
const naam = prompt(" enter your name :");

let luckynum = [ 12, 10, 9, 7, 2, 1, 0];

let Usernum = Math.floor(Math.random()*13);
console.log("juwari Name i :", naam.toUpperCase());
console.log(" lucky Num :", Usernum);

if(luckynum === luckynum[0]){
    console.log(" YOU WIN 1000 RUPEES");
}
else if(luckynum === luckynum[1]){
    console.log(" 150 rupiya dega");
}
else if(luckynum === luckynum[2]){
    console.log(" 2 rupiya wala chochalate")

}
else if( luckynum === luckynum[3]){
    console.log(" Global ki canyeen mai ek chaiiiiiiii");
}
else if ( luckynum === luckynum[4]){
    console.log(" YOU WIN 3000 RUPEES");
}

else{
    console.log("next Time!");
    
}