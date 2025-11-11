const readline = require("readline");
const chalk = require("chalk");
const jokesApi = require("./JokesApi.json");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log(chalk.cyan("Welcome to the Joke App!\n"));

rl.question("Press Enter to get a random joke... ", () => {
  const randomIndex = Math.floor(Math.random() * jokesApi.length);
  const joke = jokesApi[randomIndex];
  
  console.log(chalk.redBright(`\n${joke.type}`));
  console.log(chalk.yellow(`\n${joke.setup}`));
  console.log(chalk.green(`${joke.punchline}\n`));

  rl.close();
});
