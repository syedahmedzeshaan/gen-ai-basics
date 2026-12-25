// import z from "zod";

// const url = "http://localhost:11434/api/chat";

// type Message = {
//     role:string;
//     content:string;
// }

// type ollamaResponse = {
//     message:{
//         role:string;
//         content:string;
//     };
//     done:boolean
// };

// const formatZodSchema = z.object({
//     project_name:z.string(),
//     description:z.string(),
//     files:z.array(z.string())
// });

// const format = {
//     type:"object",
//     properties:{
//         project_name:{
//             type:"string"
//         },
//         description:{
//             type:"string"
//         },
//         files:{
//             type:"array",
//             items:{
//                 type:"string"
//             }
//         }
//     },
//     required: ["project_name", "description", "files"],
//     additionalProperties: false

// }



// let messages:Message[] = [];

// const systemInstruction = {
//     role:"system",
//     content:"You are a file descriptor for a proposed project.Answer the query in the format proposed in the API."
// }

// messages.push(systemInstruction);

// // msgs- > [sysInstruction,userMessage1,]

// async function interactions(input:string,messages:Message[],url:string){
//     try{

//         const userMessage = {
//         role:"user",
//         content:input
//     };

//     messages.push(userMessage);

//     const response = await fetch(url,{
//         method:"POST",
//         headers:{
//             "Content-Type":"Application/json"
//         },
//         body:JSON.stringify({
//             model:"qwen3.5:9b-32k",
//             messages:messages,
//             stream:false,
//             format:format,
//             think:false
//         })
//     });

//     if(!response.ok){
//         throw new Error(`Ollama API error : ${response.status}`)
//     }
//     const data = await response.json() as ollamaResponse;
//     const parsed = JSON.parse(data.message.content);

//     const result = formatZodSchema.safeParse(parsed);
//     if(result.success === false){
//          console.error("Invalid project structure:");
//         console.error(result.error.issues);
//         return;
//     }
//     messages.push({
//         role:"assistant",
//         content:JSON.stringify(result.data)
//     });

//     console.log(result.data);
//     }catch(error){

//     }
// }

// async function main(){
    
//     await interactions("write a simple server application in node using ts",messages,url);
//     await interactions("what if it were a go application , how would you write a basic server",messages,url);
//     await interactions("what if it were a rust application , how would you write a basic server",messages,url);

// }

// main();