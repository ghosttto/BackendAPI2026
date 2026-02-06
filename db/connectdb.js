const mongoose =require('mongoose')
const liveMongodb="mongodb+srv://yashrajsinghtomar918_db_user:ram123@cluster0.z27zv7x.mongodb.net/aistudent?appName=Cluster0"
const localdb= "mongodb://127.0.0.1:27017/aistudent"


const connectdb = async ()=>{
    try{
        const conn = await mongoose.connect(liveMongodb)
        console.log("mongodb connect")
    } catch (error){
        console.log(error)
    }


}
module.exports = connectdb