import {GoogleGenAI} from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY!;

if(!apiKey){
    throw new Error("missing gemini api key from .env")
}

const ai = new GoogleGenAI({apiKey});

async function main(input:string, system_instruction:string){
    const start = performance.now();
    const interaction = await ai.interactions.create({
        model:'gemini-3.8-flash',
        input:input,
        system_instruction,
        response_format:{
            type:"text",
            mime_type:"application/json",
            schema:{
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
                     edge_cases: {
                        type: "array",
                        items: { 
                            type: "string" 

                        },
                    },
                    
                   
                    },
                      required: [
                    "goal",
                    "likely_files",
                    "acceptance_criteria",
                    "edge_cases"],
                }
            }
        
    });
    const elapsed = (performance.now() - start) / 1000;
    const taskSpec = JSON.parse(interaction.output_text!);

    console.log("\nGoal:",taskSpec.goal);
    console.log("\nlikely_files:",taskSpec.likely_files)
    console.log(`Response received in ${elapsed.toFixed(2)} seconds`);
}

const system_instruction = "You are a software requirements analyst. When given a software project idea, explain its goal, likely files, acceptance criteria, and edge cases";
const input = "Build a REST API for managing tasks using Rust and Database of your choice";
main(input, system_instruction);