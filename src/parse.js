const { parse, isValid } = require('date-fns');

/** Reads a day written as 2024-01-15 into a local date (Invalid Date if it is not one). */
const readDay = (text) => parse(text, 'yyyy-MM-dd', new Date());

const isRealDay = (text) => isValid(readDay(text));

module.exports = { readDay, isRealDay };
