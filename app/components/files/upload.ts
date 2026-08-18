import { action } from '@ember/object';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type FileQueueService from 'ember-file-upload/services/file-queue';
import { UploadFile } from 'ember-file-upload';
import type DataTransferWrapper from 'ember-file-upload/system/data-transfer-wrapper';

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
