import { modifier } from 'ember-modifier';

export default modifier(function setProperty(element, _positional, named) {
  for (let key in named) {
    element[key] = named[key];
  }
});
