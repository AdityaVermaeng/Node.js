const path=require("path")
/**
 * path.join()

const relativePath= path.join("a","b","c","demo.txt");
console.log("relativePath:",relativePath);
 */

/**
 * path.resolve()

const absolutePath= path.resolve("a","b","c","demo.js");
console.log('absolutePath',absolutePath);
 */

/**
 * path.dirname()//return the directory of file
 * path.basename()//return the exact file name with ext
 * path.extname()//return file's extension

const x=path.dirname(__filename);
const y=path.basename(__filename);
const z=path.extname(__filename);

console.log("x:",x);
console.log("y:",y);
console.log("z:",z);
*/

/**
 * path.parse()// build a path object from a path string
 * path.format()// build a path string from a path object


const pathObj=path.parse(__filename);
console.log("pathObj:",pathObj);

console.log("filename:",pathObj.name)
console.log("filename with ext:",pathObj.base);
console.log("file extension:",pathObj.ext);


const z=path.format(pathObj);
console.log("z:",z);
 */


