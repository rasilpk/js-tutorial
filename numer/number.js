let a=document.getElementsByTagName("p")
let b=document.getElementById("abc")
count=0
function increase(){
    count++
    b.innerHTML=count
}
function reset(){
    count=0
    a.innerHTML=count
}
function decrease(){
    count--
    b.innerHTML=count
}
