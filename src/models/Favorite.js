const {Schema,model}=require('mongoose');
const schema=new Schema({user:{type:Schema.Types.ObjectId,ref:'User',required:true},ad:{type:Schema.Types.ObjectId,ref:'Ad',required:true}},{timestamps:true}); schema.index({user:1,ad:1},{unique:true}); module.exports=model('Favorite',schema);
