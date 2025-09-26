const toFareinheit=document.getElementById(`toFareinheit`);
const toCelsius=document.getElementById(`toCelsius`);
const textBox=document.getElementById(`textBox`);
const results=document.getElementById(`results`);
let temp;
function convert(event){

   if(toFareinheit.checked ){
      temp=Number(textBox.value);
      temp=9/5+32;
      results.textContent=temp.toFixed(1)+"🌡F";
   }
   else if(toCelsius.checked){
       temp=Number(textBox.value);
      temp=(temp-32)+5/9;
      results.textContent=temp.toFixed(1)+"🌡C";

   }
   else{
      results.textContent="select a unit"
   }

}
