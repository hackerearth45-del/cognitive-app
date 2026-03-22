import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';

async function run() {
  const env = fs.readFileSync('.env.local', 'utf8');
  const key = env.split('=')[1].trim();
  const genAI = new GoogleGenerativeAI(key);

  try {
    console.warn("Listing models...");
    throw new Error("No listModels implementation in standard V1 SDK, let me fetch it manually via HTTP!");
  } catch(e) {
    console.error(e.message);
  }
}
run();
