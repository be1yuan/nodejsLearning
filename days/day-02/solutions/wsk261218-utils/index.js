// const {capitalize, truncate, slugify} = require('./string')
// const {formatDate, timeAgo, isWeekend} = require('./date')
// const {chunk, unique, shuffle} = require('./array')

// module.exports = {capitalize, truncate, slugify, formatDate, timeAgo, isWeekend, chunk, unique, shuffle}

const string = require('./string')
const date = require('./date')
const array = require('./array')

module.exports = {...string, ...date, ...array}