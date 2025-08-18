import { Component, Input } from '@angular/core';
import { TEXTCONTENT } from '../../text-content';
import { CONSTANTS } from '../../constants';

@Component({
  selector: 'app-clip-generation-interface',
  imports: [],
  templateUrl: './clip-generation-interface.html',
  styleUrl: './clip-generation-interface.css'
})
export class ClipGenerationInterface {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  get text() {
    return TEXTCONTENT[this.activeLanguage].clipGenerationInterface
  }

  get constants() {
    return CONSTANTS
  }
}
