import type RouterService from '@ember/routing/router-service';
import type Transition from '@ember/routing/transition';
import { modifier } from 'ember-modifier';

export default modifier<{
  Element: HTMLElement;
  Args: { Positional: [RouterService, () => boolean] };
}>((element, [router, hasUnsavedChanges]) => {
  const view = element.ownerDocument.defaultView;
  if (!view) return;

  function beforeUnload(event: BeforeUnloadEvent) {
    if (hasUnsavedChanges()) event.preventDefault();
  }

  function routeWillChange(transition: Transition) {
    if (transition.from === transition.to || !hasUnsavedChanges()) return;

    if (!view?.confirm('Discard unsaved changes to this post?')) {
      transition.abort();
    }
  }

  view.addEventListener('beforeunload', beforeUnload);
  router.on('routeWillChange', routeWillChange);

  return () => {
    view.removeEventListener('beforeunload', beforeUnload);
    router.off('routeWillChange', routeWillChange);
  };
});
