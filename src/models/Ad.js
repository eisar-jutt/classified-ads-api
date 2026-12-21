const { Schema, model } = require('mongoose');
const schema = new Schema({ title:{type:String,required:true,trim:true}, description:{type:String,required:true,trim:true}, price:{type:Number,required:true,min:0}, location:{type:String,required:true,trim:true}, condition:{type:String,enum:['new','used'],default:'used'}, images:[String], category:{type:Schema.Types.ObjectId,ref:'Category',required:true}, seller:{type:Schema.Types.ObjectId,ref:'User',required:true}, status:{type:String,enum:['active','sold'],default:'active'} },{timestamps:true});
schema.index({title:'text',description:'text',location:'text'});
module.exports=model('Ad',schema);
