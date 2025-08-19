import { Component, Inject } from '@angular/core';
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
  constructor(@Inject('activeLanguage') public activeLanguage: 'NL' | 'EN') {}

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
