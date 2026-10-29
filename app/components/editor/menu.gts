import type { TextAction } from '../editor';
import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';
import { fn, hash } from '@ember/helper';
import not from 'ember-truth-helpers/helpers/not';
import DropdownMenu from 'ember-ui/components/dropdown/menu';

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
    <button type="button" {{on "click" (fn @editorAction "bold")}}>
      bold
    </button>
    <button type="button" {{on "click" (fn @editorAction "italic")}}>
      italic
    </button>
    <button type="button" {{on "click" (fn @editorAction "underline")}}>
      underline
    </button>
    <button type="button" {{on "click" (fn @editorAction "strikethrough")}}>
      strikethrough
    </button>
    <button type="button" {{on "click" (fn @editorAction "link")}}>
      anchor
    </button>
    <button type="button" {{on "click" (fn @editorAction "orderedList")}}>
      OL
    </button>
    <button type="button" {{on "click" (fn @editorAction "list")}}>
      UL
    </button>
    <button type="button" {{on "click" (fn @editorAction "code")}}>
      Code
    </button>
    <button type="button" {{on "click" (fn @editorAction "codeBlock")}}>
      Codeblock
    </button>
    <button type="button" {{on "click" (fn @editorAction "paragraph")}}>
      P
    </button>
    <DropdownMenu @label="Type">
      <:menu>
        <ul>
          <li>
            <button
              type="button"
              {{on "click" (fn @editorAction "heading" (hash level=1))}}
            >
            </button>
          </li>
          <li>
            <button
              type="button"
              {{on "click" (fn @editorAction "heading" (hash level=2))}}
            >
            </button>
          </li>
          <li>
            <button
              type="button"
              {{on "click" (fn @editorAction "heading" (hash level=3))}}
            >
            </button>
          </li>
          <li>
            <button
              type="button"
              {{on "click" (fn @editorAction "heading" (hash level=4))}}
            >
            </button>
          </li>
          <li>
            <button
              type="button"
              {{on "click" (fn @editorAction "heading" (hash level=5))}}
            >
            </button>
          </li>
          <li>
            <button
              type="button"
              {{on "click" (fn @editorAction "heading" (hash level=6))}}
            >
            </button>
          </li>
        </ul>
      </:menu>
    </DropdownMenu>

    <button type="button" {{on "click" (fn @editorAction "hardBreak")}}>
      {{! hardBreak }}
      /n
    </button>

    <DropdownMenu @label="Colors">
      <:menu>
        <div tabindex="-1">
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
      </:menu>
    </DropdownMenu>

    <button type="button" {{on "click" (fn @editorAction "alignLeft")}}>
      alignLeft
    </button>
    <button type="button" {{on "click" (fn @editorAction "alignCenter")}}>
      alignCenter
    </button>
    <button type="button" {{on "click" (fn @editorAction "alignRight")}}>
      alignRight
    </button>
    <button type="button" {{on "click" (fn @editorAction "alignJustify")}}>
      alignJustify
    </button>
    {{#if @hasImagePicker}}
      <button
        type="button"
        {{on "click" (fn @editorAction "toggleImagePicker")}}
      >
        toggleImagePicker
      </button>
    {{/if}}
    <button
      type="button"
      disabled={{not @canUndo}}
      {{on "click" (fn @editorAction "undo")}}
    >
      undo
    </button>
    <button
      type="button"
      disabled={{not @canRedo}}
      {{on "click" (fn @editorAction "redo")}}
    >
      redo
    </button>
  </div>
</template>;

export default EditorMenuComponent;
