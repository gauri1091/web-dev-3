import EventEmitter from "node:events";

const emitter = new EventEmitter()

emitter.on("signup", ()=>{
    console.log("user signed up using on() method")
})

emitter.on("signup", ()=>{
    console.log("user signed up using once() method")
})

console.log("first signup");
emitter.emit("signup")

console.log("second signup");
emitter.emit("signup")

console.log("third signup");
emitter.emit("signup")