//valid bangladeshi number
function validContact(contact){
    if (typeof contact !== "string"){
        return "invalid";
    }
if(
    contact.length == 11 && 
    contact.startsWith("01") == true 
    && contact.includes(" ") != true
){
    return true;

}
else{
    return false;
}

}








//     if (contact.length !=11){
//         return false;
//     }
//     if(contact.startsWith("01")== false){
//      return false;   
//     }
//     if(contact.includes(" ")== true){
//         return false;
//     }
//     return true;
// }
console.log(validContact("01755020300"))

