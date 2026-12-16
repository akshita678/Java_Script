// random logic based on letters of name we add it then simplysquare the result then divide with 101 to get 0 -100 range of value 

let form=document.querySelector("form")
form.addEventListener('submit',(e)=>{
    e.preventDefault(); // helps to retain default submit

 let boy=document.querySelector("#boy")
  let girl=document.querySelector("#girl")
  let l1=boy.value.length
  let l2=girl.value.length
  let result=((l1+l2)**2)% 101 
 document.querySelector('h2').textContent=`Resulting compatibilty is ${result} %`
})