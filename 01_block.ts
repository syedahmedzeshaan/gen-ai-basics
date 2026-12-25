// task-spec generator: goal, likely files, acceptance criteria, edge cases
`
1. Make a basic model API request from TypeScript
2. Write system instructions and use prompting patterns
3. Generate structured output and validate it with a schema
4. Maintain conversation history in message format   
5. Understand streaming without spending too long on it
6. Add error handling (timeouts, invalid responses, API errors)

7. Build a task-spec generator: goal, likely files, acceptance criteria, edge cases
`
import z from "zod";
const url = "http://localhost:11434/api/chat";

type Message = {
    role:string;
    content:string;
}

type ollamaResponse = {
    message:{
        role:string;
        content:string;
    };
    done:boolean
};

const taskFormat = {
    type:"object",
    properties:{
        goal:{
             type:"string"
        },
        likely_files:{
            type:"array",
            items:{
                type:"string"
            }
        },
        acceptance_criteria:{
            type:"array",
            items:{
                type:"string"
            }
        },
        edge_cases:{
            type:"array",
            items:{
                type:"string"
            }
        }
    },
    required:["edge_cases","acceptance_criteria","likely_files","goals"]
}

const taskZodSchema = z.object({
    goal:z.string(),
    likely_files:z.array(z.string()),
    acceptance_criteria:z.array(z.string()),
    edge_cases:z.array(z.string()),
});

const messages : Message[] = [];

const SystemInstruction = {
    role:"system",
    content:`
    You are a task - specifications generator. Generate 
    1.goal
    2.likely files
    3.acceptance criteria

    in the format as requested

    `
}

messages.push(SystemInstruction);

async function interaction(content:string,url:string,messages:Message[]){
    try{
        const userInput = {
        role:"user",
        content
    };
    messages.push(userInput);

    const response = await fetch(url,{
        method:"POST",
        headers:{
            "Content-Type":"Application/json"
        },
        body:JSON.stringify({
            model:"qwen3.5:9b-32k",
            messages:messages,
            think:false,
            stream:false,
            format:taskFormat
        })
    });

    if(!response.ok){
        throw new Error(`Ollama API error : ${response.status}`)
    }

    const data = await response.json() as ollamaResponse;
    const parsed = JSON.parse(data.message.content);
    const result = taskZodSchema.safeParse(parsed);
    if(!result.success){
         console.error("Invalid project structure:");
        console.error(result.error.issues);
        return;
    }
    messages.push({
        role:"assistant",
        content:JSON.stringify(result.data)
    });
    console.log(result.data);
    }
    catch(err){

    }

}

async function exec(url:string,messages:Message[]){
    await interaction("give specifications of a task manager application written in node js using ts ",url,messages);
    // await interaction("",url,messages);
    // await interaction("",url,messages);
    // await interaction("",url,messages);


}

exec(url,messages);