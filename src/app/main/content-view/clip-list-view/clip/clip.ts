import { Component, Input } from '@angular/core';
import { TEXTCONTENT } from '../../../../text-content';
import { Clip as ClipData } from '../../../../services/clip-service';

@Component({
  selector: 'app-clip',
  imports: [],
  templateUrl: './clip.html',
  styleUrl: './clip.css'
})
export class Clip {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'
  @Input() clipData!: ClipData

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView.clipList
  }
}
