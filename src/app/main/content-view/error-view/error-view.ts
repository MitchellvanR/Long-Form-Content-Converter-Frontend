import { Component, Input } from '@angular/core';
import { TEXTCONTENT } from '../../../text-content';

@Component({
  selector: 'app-error-view',
  imports: [],
  templateUrl: './error-view.html',
  styleUrls: [
    './error-view.css',
    '../content-view.css'
  ]
})
export class ErrorView {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
