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

  download() {
    fetch(this.clipData.url)
      .then(response => response.blob())
      .then(blob => {
        const blobUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = this.clipData.title + '.mp4';
        a.click();
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch(err => {
        console.error('Download failed:', err);
        alert('Failed to download clip.');
      });
  }

}
