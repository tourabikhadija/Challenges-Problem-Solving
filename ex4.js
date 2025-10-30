 const prompt = require ("prompt-sync")();

 
 let tab =[2, 4, 6, -3, 5, 7];
 let sum =0;
for (let i=0 ; i<tab.length; i++) {
  if (tab[i]<0) {
      break 
  }else{
    sum+=tab[i]
  }
  
  }
    console.log(sum);

