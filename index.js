const mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/tripdb")
.then (async () => {
    const People = mongoose.model("People",{name:String,age:Number,city:String},"People");
    await People.create({name:"Subathra",age:19,city:"CBE"});
    await People.create({name:"Rithika",age: 18,city:"Chennai"});
    await People.create({name:"Ranjan",age: 22,city:"Hyderbad"});
    await People.create({name:"Vidhya",age: 20,city:"CBE"});
    await People.create({name:"Pratheeka",age: 24,city:"Chennai"});
    await People.create({name:"Mugilan",age:38,city:"Bangaloor"});
    await People.create({name:"Manosiya",age:23,city:"Delhi"});
    await People.create({name:"Sibi",age:25,city:"Pune"});

    const chennaipepole = await People.find({$or:[{city:{$eq:"Chennai"}},{age:{$lt:21}}]});
    console.log("Display all listed People in Chennai");

    const cbepeople = await People.find({$and:[{city:{$eq:"CBE"}},{age:{$gt:22}}]});
    console.log("Display all listed People in CBE");

    const onlyname = await People.find({},{name:1,_id:0});
    console.log("Display only names.");

    const person = await People.find().sort({age:1}).limit(2);
    console.log("Youngest persons");

    await People.updateMany({city:"Chennai"},{city:"Chennai(Tamil Nadu)"});
    console.log("Updated plce");

    await People.updateMany({city:"CBE"},{$inc:{age:2}});
    console.log("Updated age to cbe people");

    await People.deleteOne({age:{$gt:26}});
    console.log("The deleted pepole");

    const final = await People.find();
    console.log("The final list",final);
    


})