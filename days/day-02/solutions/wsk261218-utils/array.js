function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }
  return result;
}

// function unique(arr) {
//     return [...new Set(arr)]
// }

function unique(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index)
}

function shuffle(arr) {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

module.exports = {
    chunk,
    unique,
    shuffle
}