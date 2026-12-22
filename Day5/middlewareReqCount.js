// Create a middleware that counts the number of requests made to the server

const express=require('express')
const app=express();

app.listen(5000,()=>{
	console.log("server is running on port 5000");
});
  let count =0;
const requestCounter=(req,res,next)=>{
	res.send()

}
