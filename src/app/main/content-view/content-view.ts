import { Component, Input } from '@angular/core';
import { TEXTCONTENT } from '../../text-content';
import { NoClipsHintView } from "./no-clips-hint-view/no-clips-hint-view";
import { GeneratingClipsHintView } from "./generating-clips-hint-view/generating-clips-hint-view";
import { ErrorView } from "./error-view/error-view";
import { ClipListView } from "./clip-list-view/clip-list-view";

@Component({
  selector: 'app-content-view',
  imports: [NoClipsHintView, GeneratingClipsHintView, ErrorView, ClipListView],
  templateUrl: './content-view.html',
  styleUrl: './content-view.css'
})
export class ContentView {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
