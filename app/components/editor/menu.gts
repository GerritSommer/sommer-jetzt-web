import type { TextAction } from '../editor';
import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';
import { fn, hash } from '@ember/helper';
import Dropdown from '../dropdown';
import not from 'ember-truth-helpers/helpers/not';

interface EditorMenuSignature {
  Element: HTMLElement;
  // Blocks: { header: []; body: []; footer: [] };
  Args: {
    editorAction: (action: TextAction) => void;
    canUndo?: boolean;
    canRedo?: boolean;
    hasImagePicker?: () => void;
  };
}

const EditorMenuComponent: TOC<EditorMenuSignature> = <template>
  <div class="m-1 flex items-center gap-0.5 rounded-lg bg-gray-100 p-1 text-xl">
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "bold")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "italic")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "underline")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "strikethrough")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "link")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "orderedList")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "list")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "code")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "codeBlock")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "paragraph")}}
      >
      </button>
      <Dropdown>
        <:customTrigger as |dropdown|>
          <button
            class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
            data-ebd-id="{{dropdown.uniqueId}}-trigger"
            {{on "click" dropdown.actions.toggle}}
          >
          </button>
        </:customTrigger>
        <:content as |DropdownContent|>
          <DropdownContent>
            <div
              class="border border-gray-200 shadow flex cursor-default select-none items-center rounded py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dropdown-content"
              tabindex="-1"
            >
              <ul class="text-xl">
                <li>
                  <button
                    type="button"
                    class="hover:bg-gray-100 py-1 px-4"
                    {{on "click" (fn @editorAction "heading" (hash level=1))}}
                  >
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="hover:bg-gray-100 py-1 px-4"
                    {{on "click" (fn @editorAction "heading" (hash level=2))}}
                  >
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="hover:bg-gray-100 py-1 px-4"
                    {{on "click" (fn @editorAction "heading" (hash level=3))}}
                  >
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="hover:bg-gray-100 py-1 px-4"
                    {{on "click" (fn @editorAction "heading" (hash level=4))}}
                  >
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="hover:bg-gray-100 py-1 px-4"
                    {{on "click" (fn @editorAction "heading" (hash level=5))}}
                  >
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="hover:bg-gray-100 py-1 px-4"
                    {{on "click" (fn @editorAction "heading" (hash level=6))}}
                  >
                  </button>
                </li>
              </ul>
            </div>
          </DropdownContent>
        </:content>
      </Dropdown>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "hardBreak")}}
      >
        {{! hardBreak }}
        /n
      </button>
      <Dropdown>
        <:customTrigger as |dropdown|>
          <button
            class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
            data-ebd-id="{{dropdown.uniqueId}}-trigger"
            {{on "click" dropdown.actions.toggle}}
          >
          </button>
        </:customTrigger>
        <:content as |DropdownContent|>
          <DropdownContent>
            <div
              class="border gap-1 border-gray-200 shadow flex cursor-default select-none items-center rounded px-2.5 py-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dropdown-content"
              tabindex="-1"
            >
              <button type="button" {{on "click" (fn @editorAction "color")}}>
                <svg
                  viewBox="0 0 24 24"
                  width="2em"
                  height="2em"
                  stroke-width="2"
                  class="stroke-gray-900 fill-transparent"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              </button>
              <button
                type="button"
                {{on "click" (fn @editorAction "color" (hash color="#991b1b"))}}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="2em"
                  height="2em"
                  stroke-width="2"
                  class="stroke-red-900 fill-red-800"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              </button>
              <button
                type="button"
                {{on "click" (fn @editorAction "color" (hash color="#166534"))}}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="2em"
                  height="2em"
                  stroke-width="2"
                  class="stroke-green-900 fill-green-800"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              </button>
              <button
                type="button"
                {{on "click" (fn @editorAction "color" (hash color="#2563eb"))}}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="2em"
                  height="2em"
                  stroke-width="2"
                  class="stroke-blue-800 fill-blue-600"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              </button>
              <button
                type="button"
                {{on "click" (fn @editorAction "color" (hash color="#eab308"))}}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="2em"
                  height="2em"
                  stroke-width="2"
                  class="stroke-yellow-700 fill-yellow-500"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              </button>
              <button
                type="button"
                {{on "click" (fn @editorAction "color" (hash color="#334155"))}}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="2em"
                  height="2em"
                  stroke-width="2"
                  class="stroke-slate-900 fill-slate-700"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              </button>
            </div>
          </DropdownContent>
        </:content>
      </Dropdown>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "alignLeft")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "alignCenter")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "alignRight")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        {{on "click" (fn @editorAction "alignJustify")}}
      >
      </button>
      {{#if @hasImagePicker}}
        <button
          class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="button"
          {{on "click" (fn @editorAction "toggleImagePicker")}}
        >
        </button>
      {{/if}}
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        disabled={{not @canUndo}}
        {{on "click" (fn @editorAction "undo")}}
      >
      </button>
      <button
        class="relative grid h-10 max-h-[40px] w-10 max-w-[40px] select-none place-items-center rounded-lg text-center align-middle font-sans font-medium uppercase text-gray-900 transition-all hover:bg-gray-900/10 active:bg-gray-900/20 disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        disabled={{not @canRedo}}
        {{on "click" (fn @editorAction "redo")}}
      >
      </button>
  </div>
</template>;

export default EditorMenuComponent;
