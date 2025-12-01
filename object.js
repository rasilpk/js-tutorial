let a={
    name:"rasil",
    age:"21",
    fun:function(){
        console.log(this.name)
    },
    arrow:()=>this.age
}
a.fun()
console.log(a.arrow())