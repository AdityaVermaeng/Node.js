const fs =require("fs/promises");


/**
 * fs.writeFile("demo.txt","Hello Developer")
.then(()=>{
	console.log("Demo file Created ");
})
.catch((err)=>{
	console.log("Creation Error:",err)
})


fs.readFile("demo.txt","utf-8")
.then((data)=>{
	console.log("Data:",data)
})
.catch((err)=>{
	console.log("Read Error:",err)
})
	 */

/** fs.appendFile("demo.txt","\nmai hu Aditya")
.then(()=>{
	console.log("File Appended successfully");
})
   fs.readFile("demo.txt","utf-8")
    .then((data)=>{
	     console.log("Data:",data)
   })
    .catch((err)=>{
	     console.log("Read Error:",err)
   })
.catch((err)=>{
	console.log("Append Error:",err)
})*/

fs.mkdir("demo",{}).then(()=>{
	console.log("Folder Created successfullly")
})

   fs.writeFile("demo/f1.txt","Hello Writing start here")
	   .then(()=> console.log("File created successful"))

		    fs.readFile("demo/f1.txt","utf-8")
			   .then(()=> console.log("File Read succcess"))

				     fs.appendFile("f1.txt","\nAditya Welcome to Promise Hell")
						  .then(()=> console.log("File Appended Successfully"))
						     .catch((err)=> console.log("Append Error:",err))

							.catch((err)=> console.log("Read err:",err))

		  .catch((err)=> console.log("File Creation Error:",err))


.catch((err)=> console.log("Folder creation Error:",err));


