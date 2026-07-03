const pr=document.getElementById('console');
document.querySelector('body').addEventListener('keydown',function(element){
  if(element.key===" "){
    pr.innerHTML="Key pressed:Space"
  }else{
    pr.innerHTML=`Key pressed:${element.key}`
}
})