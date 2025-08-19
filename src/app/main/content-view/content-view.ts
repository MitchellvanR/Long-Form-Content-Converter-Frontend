import { Component, Injector, Input, Provider } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';

import { TEXTCONTENT } from '../../text-content';
import { NoClipsHintView } from "./no-clips-hint-view/no-clips-hint-view";
import { GeneratingClipsHintView } from "./generating-clips-hint-view/generating-clips-hint-view";
import { ErrorView } from "./error-view/error-view";
import { ClipListView } from "./clip-list-view/clip-list-view";
import { Clip } from '../../services/clip-service';

type ClipGenerationState = 'no-clips' | 'generating' | 'error' | 'ready';

@Component({
  selector: 'app-content-view',
  templateUrl: './content-view.html',
  imports: [
    NgComponentOutlet
  ],
  styleUrl: './content-view.css'
})
export class ContentView {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'
  @Input() state: ClipGenerationState = 'no-clips'
  @Input() clips: Clip[] = []

  stateComponentMap = {
    'no-clips': NoClipsHintView,
    'generating': GeneratingClipsHintView,
    'error': ErrorView,
    'ready': ClipListView
  }

  get currentComponent() {
    return this.stateComponentMap[this.state]
  }

  get currentInjector(): Injector {
    const providers: Provider[] = [{ provide: 'activeLanguage', useValue: this.activeLanguage }]

    if (this.state === 'ready') {
      providers.push({ provide: 'clips', useValue: this.clips })
    }

    return Injector.create({ providers })
  }

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView
  }
}
