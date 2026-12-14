
type ollamaResponse = {
    message:{
        role:string;
        content:string;
    };
    done:boolean
};


type Message = {
    role:"system"|"user"|"assistant";
    content:string
}

const messages:Message[] = [];

const systemInstruction:Message = {
    role:"system",
    content:"You are a helpful assistant."
}

messages.push(systemInstruction);

async function chat(userInput:string,messages:Message[]){
    messages.push({
        role:"user",
        content:userInput
    });

    const response = await fetch("http://localhost:11434/api/chat",{
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        }
        ,
        body: JSON.stringify({
            model: "qwen3.5:9b-32k",
            messages,
            stream: false,
            think: false,
            })
    });
     const data = await response.json() as ollamaResponse;

     const assistantMessage : Message = {
        role:"assistant",
        content:data.message.content
     }

     messages.push(assistantMessage);

       console.log("Assistant:", assistantMessage.content);
}



await chat("My name is Alex.I like Tuna",messages);
await chat("What is my name?",messages);
await chat("What do i like?",messages);