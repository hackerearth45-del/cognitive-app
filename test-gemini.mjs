import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';

async function run() {
  const env = fs.readFileSync('.env.local', 'utf8');
  const key = env.split('=')[1].trim();
  const genAI = new GoogleGenerativeAI(key);

  const modelsToTest = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro', 'gemini-2.0-flash'];

  for (const modelName of modelsToTest) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const res = await model.generateContent("Reply 'yes'");
      console.log(`[SUCCESS] ${modelName}`);
      // Break on first success
      return;
    } catch(e) {
      console.log(`[FAIL] ${modelName} - ${e.message.split('\n')[0]}`);
    }
  }
}
run();
