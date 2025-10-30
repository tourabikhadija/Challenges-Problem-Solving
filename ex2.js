
const prompt = require ("prompt-sync")();


let number= prompt("entre un number :");
for (let i=1; i<= number; i++){
   if (i %3 == 0 && i %5 ==0)
   console.log ("TechLead");
    else if (i %5 == 0){
  console.log ("tech");
    }
   else if (i %3 ==0){
  console.log ("Lead");
   }else{
    console.log(i)
   }
   
}


