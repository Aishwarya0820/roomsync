const cache = {};

const setCache = (key, data, ttl = 60000) => {
  cache[key] = data;

  setTimeout(() => {
    delete cache[key];
  }, ttl);
};

const getCache = (key) => {
  return cache[key];
};

module.exports = { setCache, getCache };