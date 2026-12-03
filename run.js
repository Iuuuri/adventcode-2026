const readline = require('readline');
const { spawn } = require('child_process');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Which exercise do you want to run? ', (answer) => {
  const exercise = Number(answer);

  if (!Number.isInteger(exercise) || exercise < 1 || exercise > 25) {
    console.log('Invalid exercise number!');
    rl.close();
    return;
  }

  console.log(`\nRunning exercise ${exercise}...\n`);

  const process = spawn('npx', ['tsx', `exercise-${exercise}/index.tsx`], {
    stdio: 'inherit',
    shell: true,
  });

  process.on('close', (code) => {
    rl.close();
    if (code !== 0) {
      console.log(`Exercise exited with code ${code}`);
    }
  });
});
