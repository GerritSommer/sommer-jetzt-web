import Component from '@glimmer/component';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import type { ChainedCommands, Editor } from '@tiptap/core';
import { useEditorState } from 'ember-tiptap';
import Bold from '../../../svg/editor/bold.svg?component';
import Italic from '../../../svg/editor/italic.svg?component';
import Underline from '../../../svg/editor/underline.svg?component';
import Strike from '../../../svg/editor/strikethrough.svg?component';
import Code from '../../../svg/editor/code.svg?component';
import Paragraph from '../../../svg/editor/paragraph.svg?component';
import Heading2 from '../../../svg/editor/heading-2.svg?component';
import Heading3 from '../../../svg/editor/heading-3.svg?component';
import BulletList from '../../../svg/editor/list.svg?component';
import OrderedList from '../../../svg/editor/ordered-list.svg?component';
import CodeBlock from '../../../svg/editor/code-block.svg?component';
import Undo from '../../../svg/editor/undo.svg?component';
import Redo from '../../../svg/editor/redo.svg?component';

type Icon = typeof Bold;

interface Control {
  label: string;
  shortcut: string;
  icon?: Icon;
  symbol?: string;
  command: (chain: ChainedCommands) => ChainedCommands;
  active?: (editor: Editor) => boolean;
}

const groups: { label: string; controls: Control[] }[] = [
  {
    label: 'Text style',
    controls: [
      {
        label: 'Bold',
        shortcut: 'Mod+B',
        icon: Bold,
        command: (c) => c.toggleBold(),
        active: (e) => e.isActive('bold'),
      },
      {
        label: 'Italic',
        shortcut: 'Mod+I',
        icon: Italic,
        command: (c) => c.toggleItalic(),
        active: (e) => e.isActive('italic'),
      },
      {
        label: 'Underline',
        shortcut: 'Mod+U',
        icon: Underline,
        command: (c) => c.toggleUnderline(),
        active: (e) => e.isActive('underline'),
      },
      {
        label: 'Strikethrough',
        shortcut: 'Mod+Shift+S',
        icon: Strike,
        command: (c) => c.toggleStrike(),
        active: (e) => e.isActive('strike'),
      },
      {
        label: 'Inline code',
        shortcut: 'Mod+E',
        icon: Code,
        command: (c) => c.toggleCode(),
        active: (e) => e.isActive('code'),
      },
    ],
  },
  {
    label: 'Paragraph style',
    controls: [
      {
        label: 'Paragraph',
        shortcut: 'Mod+Alt+0',
        icon: Paragraph,
        command: (c) => c.setParagraph(),
        active: (e) => e.isActive('paragraph'),
      },
      {
        label: 'Heading 2',
        shortcut: 'Mod+Alt+2',
        icon: Heading2,
        command: (c) => c.toggleHeading({ level: 2 }),
        active: (e) => e.isActive('heading', { level: 2 }),
      },
      {
        label: 'Heading 3',
        shortcut: 'Mod+Alt+3',
        icon: Heading3,
        command: (c) => c.toggleHeading({ level: 3 }),
        active: (e) => e.isActive('heading', { level: 3 }),
      },
      {
        label: 'Bullet list',
        shortcut: 'Mod+Shift+8',
        icon: BulletList,
        command: (c) => c.toggleBulletList(),
        active: (e) => e.isActive('bulletList'),
      },
      {
        label: 'Numbered list',
        shortcut: 'Mod+Shift+7',
        icon: OrderedList,
        command: (c) => c.toggleOrderedList(),
        active: (e) => e.isActive('orderedList'),
      },
      {
        label: 'Block quote',
        shortcut: 'Mod+Shift+B',
        symbol: '\u275D',
        command: (c) => c.toggleBlockquote(),
        active: (e) => e.isActive('blockquote'),
      },
      {
        label: 'Code block',
        shortcut: 'Mod+Alt+C',
        icon: CodeBlock,
        command: (c) => c.toggleCodeBlock(),
        active: (e) => e.isActive('codeBlock'),
      },
    ],
  },
  {
    label: 'History',
    controls: [
      {
        label: 'Undo',
        shortcut: 'Mod+Z',
        icon: Undo,
        command: (c) => c.undo(),
      },
      {
        label: 'Redo',
        shortcut: 'Mod+Shift+Z',
        icon: Redo,
        command: (c) => c.redo(),
      },
    ],
  },
];

// Match the platform check ProseMirror uses for its Mod key.
const usesCommand =
  typeof navigator !== 'undefined' &&
  /Mac|iP(hone|[oa]d)/.test(navigator.platform);

/** Keeps formatting and history controls in sync with the editor. */
export default class TextEditorMenu extends Component<{
  Args: {
    /** Tiptap editor instance controlled by this toolbar. */
    editor: Editor;
  };
}> {
  state = useEditorState(this, {
    editor: () => this.args.editor,
    selector: ({ editor }) =>
      groups.map(({ label, controls }) => ({
        label,
        controls: controls.map((control) => ({
          ...control,
          tooltip: `${control.label} (${control.shortcut
            .replace('Mod', usesCommand ? 'Cmd' : 'Ctrl')
            .replace('Alt', usesCommand ? 'Option' : 'Alt')})`,
          ariaShortcut: control.shortcut.replace(
            'Mod',
            usesCommand ? 'Meta' : 'Control',
          ),
          pressed: control.active ? String(control.active(editor)) : undefined,
          disabled: !control.command(editor.can().chain()).run(),
        })),
      })),
  });

  run = (control: Control) => {
    control.command(this.args.editor.chain().focus()).run();
  };

  <template>
    <div
      class="editor-menu"
      role="group"
      aria-label="Editor formatting"
      data-test-editor-menu
    >
      {{#each this.state.current as |group|}}
        <div class="editor-menu-group" role="group" aria-label={{group.label}}>
          {{#each group.controls as |control|}}
            <button
              type="button"
              class="button is-text text-muted"
              aria-label={{control.label}}
              aria-pressed={{control.pressed}}
              aria-keyshortcuts={{control.ariaShortcut}}
              title={{control.tooltip}}
              disabled={{control.disabled}}
              data-test-editor-tool={{control.label}}
              {{on "click" (fn this.run control)}}
            >
              {{#if control.icon}}
                <control.icon
                  aria-hidden="true"
                  height="1.25em"
                  width="1.25em"
                />
              {{else}}
                <span aria-hidden="true">{{control.symbol}}</span>
              {{/if}}
            </button>
          {{/each}}
        </div>
      {{/each}}
    </div>
  </template>
}
