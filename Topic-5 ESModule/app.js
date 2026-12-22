// const fullname ="Virat Kohli";
// const sum=(a,b) => a+b;
// const sub=(a,b)=>  a>b ? a-b : b-a;

// export {fullname,sum,sub};

//We are going to use named export

export const sum=(a,b) => a+b;
export const sub=(a,b)=>  a>b ? a-b : b-a;
export const  pow=(a,b)=>  a**b;

const fullname ="Virat Kohli";
export default fullname; //default export
