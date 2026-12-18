function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

function truncate(str, length) {
    if (str.length > length) {
        return str.slice(0, length) + '...';
    } else {
        return str;
    }
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[\s\W]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

module.exports = { capitalize, truncate, slugify };