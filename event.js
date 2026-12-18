import EventEmitter from "node:events";

const emitter = new EventEmitter()

//Event Regsitration

emitter.on("orderPlaced", (orderName , orderPrice)=>{
    console.log(`Order ${orderName} and price:${orderPrice} Placed Successfully`)
})
emitter.on("orderPlaced", ()=>{
    console.log("Notification send to the user");
})
emitter.on("orderPlaced", ()=>{
    console.log("Email send");
})
emitter.on("orderPlaced", ()=>{
    console.log("Inventory updated");
})

emitter.emit("orderPlaced","one plus nord 3 pro earbuds",3099)

















