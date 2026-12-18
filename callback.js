function greet(username,callback){
    console.log("Welcome")
    if (typeof callback === "function"){
        callback(username)
    }
}
greet("Gauri", (username)=>{
    console.log("hello", username)
})