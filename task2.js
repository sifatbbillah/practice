function sumOfArray(arr){
    let sum =0;
    if(Array.isArray(arr) == false){
        return "invalid";
    }
    for (let num of arr){
        if(typeof num !== 'number'){
            return "invalid";
        }
        sum =sum + num;
        
    }
return sum;
}
let result = sumOfArray([3,7, "ekso", 8]);
console .log(result);