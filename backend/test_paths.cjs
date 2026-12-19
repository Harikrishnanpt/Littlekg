const path = require('path');
const fs = require('fs');

const testPaths = [
  'app/api/auth/login/route.js',
  'app/api/settings/route.js'
];

testPaths.forEach(filePath => {
  const absolutePath = path.resolve('/var/www/html/LittleKg/backend', filePath);
  const dirPath = path.dirname(absolutePath);
  
  // Simulated import paths from the files
  const importsFromLogin = '../../../../lib/auth';
  const importsFromSettings = '../../../../lib/auth'; // as it is now
  
  const importPath = filePath.includes('login') ? importsFromLogin : importsFromSettings;
  const resolvedImport = path.resolve(dirPath, importPath);
  
  console.log(`File: ${filePath}`);
  console.log(`Directory: ${dirPath}`);
  console.log(`Import: ${importPath}`);
  console.log(`Resolved: ${resolvedImport}`);
  console.log(`Exists: ${fs.existsSync(resolvedImport + '.js') || fs.existsSync(resolvedImport)}`);
  console.log('---');
});
