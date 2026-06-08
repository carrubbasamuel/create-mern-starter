#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const projectName = process.argv[2];

if (!projectName) {
  console.error('Errore: specifica il nome del progetto.');
  console.log('Esempio:');
  console.log('  npx create-mern-starter nome-progetto');
  process.exit(1);
}

const targetDir = path.resolve(process.cwd(), projectName);
const templateDir = path.resolve(__dirname, '..', 'template');

if (fs.existsSync(targetDir)) {
  console.error(`Errore: la cartella "${projectName}" esiste già.`);
  process.exit(1);
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

try {
  copyRecursive(templateDir, targetDir);

  // Aggiorna il nome del progetto nel package.json root
  const pkgPath = path.join(targetDir, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.name = projectName;
  pkg.private = true;
  pkg.description = `Progetto ${projectName} generato da create-mern-starter`;
  pkg.author = '';
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

  // Aggiorna titolo README
  const readmePath = path.join(targetDir, 'README.md');
  if (fs.existsSync(readmePath)) {
    let readme = fs.readFileSync(readmePath, 'utf8');
    readme = readme.replace(/^# MERN Starter/m, `# ${projectName}`);
    fs.writeFileSync(readmePath, readme);
  }

  console.log(`\n✅ Progetto "${projectName}" creato con successo in:`);
  console.log(`   ${targetDir}\n`);
  console.log('Prossimi passi:');
  console.log(`  cd ${projectName}`);
  console.log('  npm install');
  console.log('  npm run dev       # sviluppo locale con MongoDB avviato');
  console.log('  # oppure con Docker:');
  console.log('  cd infra');
  console.log('  docker-compose -f docker-compose.dev.yml up --build\n');
} catch (err) {
  console.error('Errore durante la creazione del progetto:', err.message);
  process.exit(1);
}
