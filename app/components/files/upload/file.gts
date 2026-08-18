import type { TOC } from '@ember/component/template-only';
import type { UploadFile } from 'ember-file-upload';
import Progress from '../../ui/progress';
import or from 'ember-truth-helpers/helpers/or';

interface FilesUploadFileSignature {
  Element: HTMLLIElement;
  Args: {
    file: UploadFile;
  };
}

const FilesUploadFileComponent = <template>
  <li
    class="border border-gray-500 rounded-lg mt-6 p-3 gap-3 text-sm flex text-gray-600"
  >
    <div class="text-4xl justify-center">
    </div>
    <div class="flex flex-col flex-1">
      <div class="flex gap-1">
        <span class="flex-1 text-left leading-4 tracking-tight">
          <div class="font-medium text-gray-800">
            {{@file.name}}
            {{@file.extension}}
          </div>
          <span class="text-gray-500 text-xs">
            {{@file.size}}
          </span>
        </span>
        {{! <button
                    type="button"
                    class="w-5 h-5 rounded hover:bg-gray-100 flex items-center justify-center text-lg -right-1 -top-1 relative"
                  >
                  </button> }}
      </div>
      <span class="flex items-center gap-2">
        <Progress @progress={{@file.progress}} />
        <span class="text-xs font-medium text-gray-800 text-nowrap">
          {{or @file.progress 0}}
          %
          {{!file.loaded}}
          {{!file.state}}
        </span>
      </span>
    </div>
  </li>
</template> satisfies TOC<FilesUploadFileSignature>;

export default FilesUploadFileComponent;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Files::Upload::File': typeof FilesUploadFileComponent;
  }
}
