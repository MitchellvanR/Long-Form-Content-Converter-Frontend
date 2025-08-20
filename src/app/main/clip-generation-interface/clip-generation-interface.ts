import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TEXTCONTENT } from '../../text-content';
import { CONSTANTS } from '../../constants';
import { ClipGenerationData } from '../../models/clip-generation-data';

type ClipGenerationState = 'no-clips' | 'generating' | 'error' | 'ready';

@Component({
  selector: 'app-clip-generation-interface',
  imports: [],
  templateUrl: './clip-generation-interface.html',
  styleUrl: './clip-generation-interface.css'
})
export class ClipGenerationInterface {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'
  @Input() state: ClipGenerationState = 'no-clips'

  @Output() generateClips = new EventEmitter<ClipGenerationData>()

  get text() {
    return TEXTCONTENT[this.activeLanguage].clipGenerationInterface
  }

  get constants() {
    return CONSTANTS
  }

  submitClipData() {
    const clipData = this.formatClipData()
    this.generateClips.emit(clipData)    
  }

  private formatClipData() {
    const youtubeUrl = (document.getElementById('youtube-link') as HTMLInputElement).value;

    const minimumClipLength = Number((document.querySelectorAll('.settings-row .numeric-input')[0] as HTMLInputElement).value);
    const maximumClipLength = Number((document.querySelectorAll('.settings-row .numeric-input')[1] as HTMLInputElement).value);
    const maximumClipAmount = Number((document.querySelectorAll('.settings-row .numeric-input')[2] as HTMLInputElement).value);

    const keywordsText = (document.getElementById('keywords') as HTMLTextAreaElement).value;
    const keywords = keywordsText.split(',').map(keyword => keyword.trim()).filter(keyword => keyword.length > 0);

    const clipData: ClipGenerationData = {
      youtubeUrl,
      minimumClipLength,
      maximumClipLength,
      maximumClipAmount,
      keywords
    }

    return clipData
  }
}
