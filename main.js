const { program } = require('commander');

program.option('--name <name>');

program.parse();

console.log(program.opts());

