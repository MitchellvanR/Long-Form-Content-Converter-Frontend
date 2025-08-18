import { Component, Input } from '@angular/core';
import { TEXTCONTENT } from '../../../text-content';

@Component({
  selector: 'app-generating-clips-hint-view',
  imports: [],
  templateUrl: './generating-clips-hint-view.html',
  styleUrls: [
    './generating-clips-hint-view.css',
    '../content-view.css'
  ]
})
export class GeneratingClipsHintView {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
