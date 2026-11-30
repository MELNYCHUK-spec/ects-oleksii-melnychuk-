# ECTS Grade Calculator

A small Node.js package that converts a score from 0 to 100 into an ECTS grade.

## Installation

```bash
npm install ects-oleksiy-melnychuk
```

## Usage

```js
const ECTS = require('ects-oleksiy-melnychuk');

const calculator = new ECTS(85);
console.log(calculator.ectsFromScore()); // B
```

The score can be a number or a numeric string:

```js
new ECTS('95').ectsFromScore(); // A
```

## License

MIT
