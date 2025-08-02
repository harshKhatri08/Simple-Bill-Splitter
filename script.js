let billAmountTxt = document.querySelector("#amount");
let peopleTxt = document.querySelector("#people");
let btn = document.querySelector("button");
let billTxt = document.querySelector("h3");
 

 

btn.addEventListener("click",()=>{

  
let userBillAmt =  billAmountTxt.value;
let userPeople =  peopleTxt.value;

if(userBillAmt == "" || userPeople == "" ||userBillAmt<=0 || userPeople<=0){
    alert("Please Enter a valid value...");
    billTxt.textContent = `Each People Should Pay $ 0.00`;
}
 


let totalDistributoion =  (userBillAmt/userPeople).toFixed(2);
billTxt.textContent = `Each Person Should Pay $ ${totalDistributoion}`;


});