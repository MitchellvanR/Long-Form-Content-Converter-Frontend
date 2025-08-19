import { Component, Inject } from '@angular/core';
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
  constructor(@Inject('activeLanguage') public activeLanguage: 'NL' | 'EN') {}

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
