let heading=document.getElementById("head")
let btn=document.getElementById("btn")
var a=["","red","violet","blue","green","yellow","navy","skyblue","pink","gray","orange"]
var index=0
btn.addEventListener("click",changecolor)


function changecolor(){
    heading.style.color=a[index]
    a[index++]
    if(index==11){
    index=0
}
}
