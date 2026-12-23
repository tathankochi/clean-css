var configuration = require('../../configuration');

// e.g. `border-top` and `border-color` have `border-top-color` in common
function haveCommonLonghand(name1, name2) {
  var longhands = longhandsOf(name2);

  return longhandsOf(name1).some(function(longhand) { return longhands.indexOf(longhand) > -1; });
}

function longhandsOf(name) {
  var descriptor = configuration[name];

  if (!descriptor || !descriptor.components) { return [name]; }

  return descriptor.components.reduce(function(longhands, component) {
    return longhands.concat(longhandsOf(component));
  }, []);
}

module.exports = haveCommonLonghand;
