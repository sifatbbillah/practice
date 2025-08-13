function cashOut(money){
    if (money < 0 || typeof money !== "number"){
        return "invalid";
    }
    
    let charge = money * (1.75 / 100);
    let fixedcharge = charge.toFixed(2)
    let finalcharge =parseFloat(fixedcharge);
        return finalcharge;
    
}
console.log(cashOut(99));
