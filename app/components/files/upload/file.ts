import Component from '@glimmer/component';
import type { UploadFile } from 'ember-file-upload';

interface Args {
  file: UploadFile;
}

export default class FilesUploadFileComponent extends Component<Args> {}
