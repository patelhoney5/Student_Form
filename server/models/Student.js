const mongoose=require('mongoose');

const studentSchema=new mongoose.Schema({
    name:String,
    std:Number,
    div:String,
    emark:Number,
    smark:Number,
    dmark:Number,   
})

const student=mongoose.model('Student',studentSchema,"student");
module.exports=student;

// module.exports = (collectionName) => {
//   return (
//     mongoose.models[collectionName] ||
//     mongoose.model(collectionName, studentSchema, collectionName)
//   );
// };