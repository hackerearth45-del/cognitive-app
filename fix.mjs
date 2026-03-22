import fs from 'fs';
['Dashboard.jsx', 'ProgressTracker.jsx', 'Subscription.jsx'].forEach(f => {
  let p = 'src/pages/' + f;
  let c = fs.readFileSync(p, 'utf8');
  if(!c.includes("import BottomNav")) {
    fs.writeFileSync(p, c.replace("export default", "import BottomNav from '../components/BottomNav';\n\nexport default"));
    console.log("Fixed " + f);
  }
});
