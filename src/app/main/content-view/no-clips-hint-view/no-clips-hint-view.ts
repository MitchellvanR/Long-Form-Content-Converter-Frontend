import { Component, Input } from '@angular/core';
import { TEXTCONTENT } from '../../../text-content';

@Component({
  selector: 'app-no-clips-hint-view',
  imports: [],
  templateUrl: './no-clips-hint-view.html',
  styleUrls: [
    './no-clips-hint-view.css',
    '../content-view.css'
  ]
})
export class NoClipsHintView {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
