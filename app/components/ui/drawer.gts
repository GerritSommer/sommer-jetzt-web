import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import { on } from '@ember/modifier';
import Component from '@glimmer/component';

export interface UiDrawerSignature {
  Args: Record<string, never>;
  Blocks: {
    default: [];
  };
  Element: HTMLElement;
}

interface PopoverElement extends HTMLElement {
  hidePopover(): void;
}

interface DrawerToggleEvent extends ToggleEvent {
  currentTarget: HTMLElement;
}

interface DrawerSnapEvent extends Event {
  currentTarget: HTMLElement;
}

interface DrawerPointerEvent extends PointerEvent {
  currentTarget: HTMLElement;
}

/** Bottom drawer with native popover dismissal and a draggable handle. */
export default class UiDrawer extends Component<UiDrawerSignature> {
  drawerId = `drawer-${guidFor(this)}`;

  #dragStartScrollTop = 0;
  #dragStartY = 0;
  #dragDrawer: HTMLElement | undefined;
  #dragOffset = 0;
  #dragScroller: HTMLElement | undefined;

  @action
  onToggle(event: DrawerToggleEvent) {
    if (event.newState === 'closed') {
      event.currentTarget.dataset.snapped = 'false';
      this.clearDragState(event.currentTarget);
      return;
    }

    const scroller = event.currentTarget.querySelector('.drawer-scroller');

    if (scroller instanceof HTMLElement) {
      scroller.scrollTop = scroller.scrollHeight;
    }
  }

  @action
  onDragStart(event: DrawerPointerEvent) {
    const drawer = event.currentTarget.closest('.drawer');
    const scroller = drawer?.querySelector('.drawer-scroller');

    if (!(scroller instanceof HTMLElement)) {
      return;
    }

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    this.#dragScroller = scroller;
    this.#dragDrawer = drawer instanceof HTMLElement ? drawer : undefined;
    this.#dragOffset = 0;
    this.#dragStartY = event.clientY;
    this.#dragStartScrollTop = scroller.scrollTop;
  }

  @action
  onDragMove(event: DrawerPointerEvent) {
    if (!this.#dragScroller) {
      return;
    }

    const dragDistance = event.clientY - this.#dragStartY;
    const dragOffset = Math.max(0, dragDistance);

    this.#dragOffset = dragOffset;
    this.#dragScroller.scrollTop = this.#dragStartScrollTop - dragDistance;

    if (this.#dragDrawer) {
      this.#dragDrawer.dataset.dragging = 'true';
      this.#dragDrawer.style.setProperty(
        '--drawer-drag-offset',
        `${dragOffset}px`,
      );
    }
  }

  @action
  onDragEnd(event: DrawerPointerEvent) {
    if (!this.#dragScroller) {
      return;
    }

    event.currentTarget.releasePointerCapture(event.pointerId);

    if (this.#dragOffset >= 80) {
      this.closeDrawer(this.#dragDrawer);
      this.clearDragState(this.#dragDrawer);
    } else {
      this.clearDragState(this.#dragDrawer);
      this.#dragScroller.scrollTo({
        top: this.#dragScroller.scrollHeight,
        behavior: 'smooth',
      });
    }

    this.#dragDrawer = undefined;
    this.#dragOffset = 0;
    this.#dragScroller = undefined;
  }

  @action
  onScrollSnapChange(event: DrawerSnapEvent) {
    this.closeWhenScrolledToTop(event.currentTarget);
  }

  @action
  onScroll(event: DrawerSnapEvent) {
    this.closeWhenScrolledToTop(event.currentTarget);
  }

  closeWhenScrolledToTop(scroller: HTMLElement) {
    if (scroller.scrollTop > 1) {
      return;
    }

    const drawer = scroller.closest('.drawer');

    if (isPopoverElement(drawer)) {
      drawer.dataset.snapped = 'true';
      this.closeDrawer(drawer);
    }
  }

  clearDragState(drawer: HTMLElement | undefined) {
    if (!drawer) {
      return;
    }

    delete drawer.dataset.dragging;
    drawer.style.removeProperty('--drawer-drag-offset');
  }

  closeDrawer(drawer: Element | null | undefined) {
    if (!isPopoverElement(drawer)) {
      return;
    }

    drawer.hidePopover();
  }

  <template>
    <button
      type="button"
      class="button primary"
      popovertarget={{this.drawerId}}
      popovertargetaction="toggle"
      data-test-drawer-trigger
    >
      Open drawer
    </button>
    <aside
      class="drawer"
      popover="auto"
      id={{this.drawerId}}
      data-test-drawer
      ...attributes
      {{on "toggle" this.onToggle}}
    >
      <div
        class="drawer-scroller"
        {{on "scroll" this.onScroll}}
        {{on "scrollsnapchange" this.onScrollSnapChange}}
      >
        <div class="drawer-slide">
          <div class="drawer-anchors">
            <div class="drawer-anchor"></div>
            <div class="drawer-anchor"></div>
          </div>
          {{! Acts like a backdrop button so you do not body click. }}
          <button
            type="button"
            popovertargetaction="hide"
            popovertarget={{this.drawerId}}
            class="drawer-curtain"
            tabindex="-1"
          ></button>
          <div class="drawer-content">
            {{! template-lint-disable no-pointer-down-event-binding }}
            <div
              class="drawer-drag"
              aria-hidden="true"
              {{on "pointerdown" this.onDragStart}}
              {{on "pointermove" this.onDragMove}}
              {{on "pointerup" this.onDragEnd}}
              {{on "pointercancel" this.onDragEnd}}
            >
              <span></span>
              <span>it's just a drawer™</span>
            </div>
            {{! template-lint-enable no-pointer-down-event-binding }}
            <div class="content">
              {{#if (has-block)}}
                {{yield}}
              {{else}}
                Drawer content
              {{/if}}
            </div>
          </div>
        </div>
      </div>
    </aside>
  </template>
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Ui::Drawer': typeof UiDrawer;
    UiDrawer: typeof UiDrawer;
  }
}

function isPopoverElement(
  value: Element | null | undefined,
): value is PopoverElement {
  return (
    value instanceof HTMLElement &&
    typeof (value as { hidePopover?: unknown }).hidePopover === 'function'
  );
}
