import fs from 'fs';

async function run() {
  const env = fs.readFileSync('.env.local', 'utf8');
  const key = env.split('=')[1].trim();
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
  const data = await response.json();
  if (data.models) {
    console.log("AUTHORIZED MODELS:");
    data.models.forEach(m => console.log(m.name));
  } else {
    console.log("Error:", JSON.stringify(data, null, 2));
  }
}
run();
