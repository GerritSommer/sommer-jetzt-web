import { action } from '@ember/object';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type FileQueueService from 'ember-file-upload/services/file-queue';
import { UploadFile } from 'ember-file-upload';
import type DataTransferWrapper from 'ember-file-upload/system/data-transfer-wrapper';
import Modal from '../modal';
import fileQueue from 'ember-file-upload/helpers/file-queue';
import FileDropzone from 'ember-file-upload/components/file-dropzone';
import { on } from '@ember/modifier';
import or from 'ember-truth-helpers/helpers/or';

interface Args {
  uploadImage?: (file: UploadFile[], dataTransfer: DataTransferWrapper) => void;
  toggleModal: () => void;
  images: File[];
  showModal: boolean;
  onClose: () => void;
}

const round = (number: number) => Math.round(number);
const allowedTypes = ['image/gif', 'image/jpeg', 'image/png', 'image/webp'];

export default class FilesUploadComponent extends Component<Args> {
  <template>
    <Modal @isModalOpen={{@showModal}} @closeModal={{@onClose}}>
      {{#let
        (fileQueue name="blog-post-images" onFileAdded=this.uploadImage)
        as |queue|
      }}
        <FileDropzone
          @queue={{queue}}
          @onDrop={{this.uploadImages}}
          @filter={{this.validateFile}}
          as |dropzone|
        >
          <div class="min-w-96 px-4 {{if dropzone.active 'rounded-lg ring-2'}}">
            <div class="flex items-center gap-2 sticky top-0 pt-4 bg-white">
              <h3
                class="text-base text-xl font-semibold leading-6 mb-2 text-left flex-1 sticky top-0"
              >
                Upload image
              </h3>
              <button
                type="button"
                class="button"
                {{on "click" @toggleModal}}
                {{! class="w-6 h-6 rounded hover:bg-gray-100 flex items-center justify-center text-lg -right-3 -top-3 relative hover-bg-gray-200" }}
              >
              </button>
            </div>
            <h4 class="text-base mb-6 text-gray-500">
              The image and it will be added to the current cursor position
            </h4>
            <div
              class="rounded-lg border-2 border-dashed border-gray-800 border-xl min-h-32 flex flex-col items-center justify-center"
            >
              <span class="text-4xl mb-2 text-gray-500">
              </span>
              <div class="text-sm text-gray-600">
                {{#if dropzone.active}}
                  <span class="font-medium">
                    Drop to upload
                  </span>
                  {{!-- {{else if queue.files.length}}
              Uploading
              {{queue.files.length}}
              files. (
              {{queue.progress}}
              %)
              <br />
              Estimated time remaining: --}}
                  {{!this.estimatedTimeRemaining queue}}
                {{else}}
                  <form aria-label="File upload" class="inline">
                    <label
                      class="underline font-medium hover:text-gray-800 hover:cursor-pointer"
                    >
                      Choose a photo
                      <input
                        type="file"
                        class="hidden"
                        {{queue.selectFile filter=this.validateFile}}
                      />
                    </label>
                  </form>
                  or drag and drop
                {{/if}}
                <p class="text-xs">
                  Max file size: 10mb
                </p>
              </div>
            </div>
            {{#if (or true this.files.length)}}
              <ul>
                {{#each this.files as |file|}}
                  {{!-- <Files::Upload::File @file={{file}} /> --}}
                {{/each}}
              </ul>
            {{/if}}
          </div>
          <div class="sticky bottom-0 py-2 bg-white">
            <button class="button" type="button">
              Close
            </button>
          </div>
        </FileDropzone>
      {{/let}}
    </Modal>
  </template>
  @service declare fileQueue: FileQueueService;

  @tracked showImagePicker = false;
  @tracked files: UploadFile[] = [];

  get queue() {
    return this.fileQueue.find('blog-post-images');
  }

  get estimatedTimeRemaining() {
    if (!this.queue) return;
    const { loaded, rate, size /* progress */ } = this.queue;
    if (!loaded || !rate || !size) return;

    const remainingBytes = size - loaded;
    const remainingMs = remainingBytes / rate;

    return remainingMs;
    // const duration = intervalToDuration({ start: 0, end: remainingMs });

    // return formatDuration(duration) || 'Less than a second';
  }

  validateFile(file: File) {
    return allowedTypes.includes(file.type);
  }

  @action
  uploadImage(file: UploadFile) {
    if (this.args.uploadImage && !Array.isArray(file)) {
      this.files = [file, ...this.files];
      // await this.args.uploadImage(file);
    }
  }

  @action
  uploadImages(file: UploadFile[]) {
    if (this.args.uploadImage && !Array.isArray(file)) {
      this.files = [file, ...this.files];
      // await this.args.uploadImage(file);
    }
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Files::Upload': typeof FilesUploadComponent;
  }
}
