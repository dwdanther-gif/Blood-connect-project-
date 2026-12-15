import mongoose from "mongoose";
const DonorSchema = mongoose.Schema(
    {
        name: {type:String,required:true},
        email:{type:String,required:true, uniqe:true},
        password:{type:String,required:true},
        profilePic: { type: String, default: "" }
    }
);
const DonorModel = mongoose.model("donorInfos",DonorSchema);
export default DonorModel;