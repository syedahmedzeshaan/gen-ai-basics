
type ollamaResponse = {
    message:{
        role:string;
        content:string;
    };
    done:boolean
};



const taskSpecSchema = {
  type: "object",
  properties: {
    goal: {
      type: "string",
    },
    files: {
      type: "array",
      items: {
        type: "string",
      },
    },
    acceptanceCriteria: {
      type: "array",
      items: {
        type: "string",
      },
    },
    edgeCases: {
      type: "array",
      items: {
        type: "string",
      },
    },
  },
  required: [
    "goal",
    "files",
    "acceptanceCriteria",
    "edgeCases",
  ],
};


const response = await fetch("http://localhost:11434/api/chat",{
    method:"POST",
    headers:{
          "Content-Type": "application/json",
    },
    body : JSON.stringify({
        model:"qwen3.5:9b-32k",
      messages: [
  {
    role: "system",
    content:
      "You are a software requirements analyst. Respect the technology stack specified by the user.",
  },
  {
    role: "user",
    content:
      "Build a REST API for managing tasks using TypeScript and PostgreSQL. Return the goal, likely files, 5 acceptance criteria, and 3 edge cases.",
  },
],
        stream:false,
        think:false,
        format:taskSpecSchema
    })
})

const data = (await response.json()) as ollamaResponse;
const taskSpec = JSON.parse(data.message.content);

console.log(JSON.stringify(taskSpec, null, 2));



// const reader = response.body!.getReader();
// const decoder = new TextDecoder();

// let buffer = "";

// while (true) {
//   const { value, done } = await reader.read();

//   if (done) break;

//   buffer += decoder.decode(value, { stream: true });

//   const lines = buffer.split("\n");
//   buffer = lines.pop()!;

//   for (const line of lines) {
//     if (line.trim() === "") continue;

//     const chunk = JSON.parse(line);

//     const content = chunk.message?.content;

//     if (content) {
//       process.stdout.write(content);
//     }
//   }
// }

// console.log();
