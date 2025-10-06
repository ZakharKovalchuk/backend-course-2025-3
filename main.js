const fs = require('fs');
const { program } = require('commander');

program
  .requiredOption('-i, --input <file>', 'Input JSON file')
  .option('-o, --output <file>', 'Output file')
  .option('-d, --display', 'Display result in console')
  .option('-c, --cylinders', 'Show number of cylinders')
  .option('-m, --mpg <value>', 'Filter cars with mpg below specified value', parseFloat);

program.parse(process.argv);
const options = program.opts();

// Перевірка обов'язкового параметра та існування файла
if (!options.input) {
    console.error('Please, specify input file');
    process.exit(1);
}

if (!fs.existsSync(options.input)) {
    console.error('Cannot find input file');
    process.exit(1);
}

// читаємо JSON
let data;
try {
    const fileContent = fs.readFileSync(options.input, 'utf-8');
    data = fileContent
    .split('\n')
    .filter(line => line.trim() !== '')
    .map(line => JSON.parse(line));
} catch (err) {
    console.error('Cannot read or parse input file');
    process.exit(1);
}

// Формуємо результат
let outputLines = data
  .filter(car => !options.mpg || car.mpg < options.mpg)
  .map(car => {
      let parts = [car.model];
      if (options.cylinders) parts.push(car.cyl);
      parts.push(car.mpg);
      return parts.join(' ');
  });

const result = outputLines.join('\n');

// Виводимо в консоль, якщо заданий -d
if (options.display) console.log(result);

// Записуємо в файл, якщо заданий -o
if (options.output) fs.writeFileSync(options.output, result);

// Якщо не вказаний ні -o, ні -d — то програма нічого не виводить


