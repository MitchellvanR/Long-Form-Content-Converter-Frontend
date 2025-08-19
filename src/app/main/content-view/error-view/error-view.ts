import { Component, Inject } from '@angular/core';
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
  constructor(@Inject('activeLanguage') public activeLanguage: 'NL' | 'EN') {}

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
