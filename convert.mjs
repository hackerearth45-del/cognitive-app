import fs from 'fs';
import path from 'path';

const files = [
  { raw: 'dashboard.html', out: 'Dashboard.jsx', classWrap: 'bg-surface text-on-surface min-h-screen' },
  { raw: 'mock_test.html', out: 'MockTest.jsx', classWrap: 'bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed' },
  { raw: 'ai_solver.html', out: 'AiDoubtSolver.jsx', classWrap: 'bg-surface font-body text-on-surface min-h-screen pb-32' },
  { raw: 'progress.html', out: 'ProgressTracker.jsx', classWrap: 'bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed' },
  { raw: 'subscription.html', out: 'Subscription.jsx', classWrap: 'text-on-surface antialiased pb-24' },
];

fs.mkdirSync('src/pages', { recursive: true });

for (const {raw, out, classWrap} of files) {
  let html = fs.readFileSync(`tmp_screens/${raw}`, 'utf8');
  let bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) continue;
  let jsx = bodyMatch[1];
  
  // Convert standard HTML to JSX
  jsx = jsx.replace(/class=/g, 'className=');
  jsx = jsx.replace(/for=/g, 'htmlFor=');
  jsx = jsx.replace(/viewbox=/g, 'viewBox=');
  jsx = jsx.replace(/stroke-dasharray=/g, 'strokeDasharray=');
  jsx = jsx.replace(/stroke-width=/g, 'strokeWidth=');
  jsx = jsx.replace(/stroke-linecap=/g, 'strokeLinecap=');
  jsx = jsx.replace(/fill-rule=/g, 'fillRule=');
  jsx = jsx.replace(/clip-rule=/g, 'clipRule=');
  jsx = jsx.replace(/xmlns:xlink/g, 'xmlnsXlink');
  jsx = jsx.replace(/charset/g, 'charSet');
  
  // Convert style="font-variation-settings: 'FILL' 1;"
  jsx = jsx.replace(/style="([^"]*)"/g, (match, p1) => {
    let styleObj = p1.split(';').reduce((acc, rule) => {
      let [key, val] = rule.split(':').map(x => x.trim());
      if (key && val) {
        let camelKey = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
        acc.push(`${camelKey}: "${val.replace(/"/g, "'")}"`);
      }
      return acc;
    }, []);
    return `style={{ ${styleObj.join(', ')} }}`;
  });

  // remove HTML comments (they break JSX)
  jsx = jsx.replace(/<!--[\s\S]*?-->/g, '');

  let componentCode = `import React from 'react';\n\nexport default function ${out.replace('.jsx', '')}() {\n  return (\n    <div className="${classWrap}">\n${jsx}\n    </div>\n  );\n}\n`;
  fs.writeFileSync(`src/pages/${out}`, componentCode);
  console.log(`Created src/pages/${out}`);
}
