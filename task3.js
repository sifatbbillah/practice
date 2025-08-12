function countVowels(str){


//   if(typeof str !== "Array"){
//     return "invalind"
//   }
  if(typeof str !== "string"){
    return "invalid";
  }
  //str = str.toLowercase();
  let count =0;

  for(let i=0;i<str.length;i++){
    if (
     str[i] == 'a' || 
     str[i] == 'e' || 
     str[i] == 'i' || 
     str[i] == 'o' || 
     str[i] == 'u'  ){

       count++; 
     }
  }
  return count;

}
let result = countVowels( "ggfqrffaaa");
console.log(result);