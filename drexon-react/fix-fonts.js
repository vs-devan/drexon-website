const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (file.endsWith('.jsx')) {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf8');
    if (content.includes('font-display italic')) {
      content = content.replace(/font-display italic/g, 'font-display');
      fs.writeFileSync(fullPath, content);
      console.log(`Updated ${file}`);
    }
  }
});
