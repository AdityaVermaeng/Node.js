const fs=require("fs");


/**
 * !fs.readFile()//async


console.log("start")
fs.readFile("demo.txt","utf-8", (err, data) => {
	if(err){
		console.log("Error:",err)
	}
	console.log("Data",data)
});


console.log("end")

*/


/**
 * fs.writeFile()//async
 * fs.readFile("filename","content-type"(error,data)=>{})//async


const data="This is a demo text file created by fs.writeFile() method";
fs.writeFile("f1.txt","Hello World", (err) => {
	if(err){
		console.log("Error:",err)
	}
	console.log("File created successfully")
});

fs.readFile("f1.txt","utf-8", (err, data) => {
	if(err){
		console.log("Error:",err)
	}
	console.log("data:",data)
});
 */

/**
 * !fs.appendFile("fileName","content",err_first_callback)//async
 */


fs.appendFile("f1.txt","\nHello guyzzz", (err) => {
	if(err){
		console.log("Append Error:",err)
	}
	console.log("File Updated Succcessfully")

	fs.readFile("f1.txt","utf-8", (error,data) => {
		if(error){
			console.log("Read Error:", error)
		}
		console.log("Data:",data)
	});
});

