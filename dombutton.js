a=document.getElementsByName("text")[0]
b=document.getElementById("head1")
function message(){
    b.innerHTML=`hello ${a.value}`
}