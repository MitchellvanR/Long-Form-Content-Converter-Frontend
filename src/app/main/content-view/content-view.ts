import { Component, Input } from '@angular/core';
import { TEXTCONTENT } from '../../text-content';

@Component({
  selector: 'app-content-view',
  imports: [],
  templateUrl: './content-view.html',
  styleUrl: './content-view.css'
})
export class ContentView {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
