import fs from 'fs';
import path from 'path';

const pagesDir = 'src/pages';
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/<nav\s+className="fixed bottom-0[\s\S]*?<\/nav>/i, '<BottomNav />');
  
  if (!content.includes('BottomNav')) {
    content = content.replace("import React from 'react';", "import React from 'react';\nimport BottomNav from '../components/BottomNav';");
  }
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated nav in ${file}`);
}
