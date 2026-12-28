const str="mehak";
//callback hell


const fs=require("fs");



fs.mkdir("demo",{},(err)=>{
	if(err) return console.log("folder creation Error",err)
    console.log("Folder created successfully");

})

fs.writeFile("demo/f2.txt","Hello Everyone",(error)=>{
	if(error){
		console.log("File creation Error");
	}
	console.log("File Created succefully");

	fs.appendFile("demo/f2.txt",str,(error)=>{
		if(error){
			console.log("file Appended error",error);

		}
		console.log("File apended successfully");

		fs.readFile("demo/f2.txt","utf-8",(error,data)=>{
			if(error){
				console.log("Read file Error",error)
			}
			console.log("File Read successfully",data)
		})
	})
})