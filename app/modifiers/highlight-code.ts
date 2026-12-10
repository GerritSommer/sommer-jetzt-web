import { modifier } from 'ember-modifier';
import lowlight from '../utils/code-highlighting';

type Token = ReturnType<typeof lowlight.highlight>['children'][number];

export default modifier<{
  Element: HTMLElement;
  Args: { Positional: [string | null | undefined] };
}>((element, [bodyHtml]) => {
  if (!bodyHtml) return;

  const document = element.ownerDocument;

  function renderToken(token: Token): Node {
    if (token.type === 'text') return document.createTextNode(token.value);
    if (token.type !== 'element') return document.createDocumentFragment();

    const span = document.createElement('span');
    const classes = token.properties.className;
    if (Array.isArray(classes)) span.className = classes.join(' ');
    span.append(...token.children.map(renderToken));
    return span;
  }

  for (const code of element.querySelectorAll('pre > code')) {
    const language = [...code.classList]
      .find((name) => name.startsWith('language-'))
      ?.slice('language-'.length);
    const source = code.textContent ?? '';
    const highlighted =
      language && lowlight.registered(language)
        ? lowlight.highlight(language, source)
        : lowlight.highlightAuto(source);

    code.replaceChildren(...highlighted.children.map(renderToken));
  }
});
