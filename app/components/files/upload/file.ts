import Component from '@glimmer/component';
import type { UploadFile } from 'ember-file-upload/upload-file';

interface Args {
  file: UploadFile;
}

export default class FilesUploadFileComponent extends Component<Args> {}
