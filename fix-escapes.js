const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('src', file => {
  if (!file.endsWith('.ts') && !file.endsWith('.tsx')) return;
  
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  // Since it was parsed with escaped strings when the tool wrote it:
  // e.g. "{\\`text-gray-600...\\`}"
  // Wait, the API receives the raw payload. The error is from Layout.tsx where the tool literally wrote:
  // className={\`text-gray...
  // Let me replace \` with backtick.
  
  let newContent = content.replace(/\\\`/g, '\`').replace(/\\\$/g, '$');
  if (file.includes('AdminEditor') || file.includes('ProblemView')) {
      newContent = newContent.replace(/\\\\n/g, '\\n');
  }

  if (content !== newContent) {
    fs.writeFileSync(file, newContent, 'utf8');
    console.log("Fixed: " + file);
  }
});

