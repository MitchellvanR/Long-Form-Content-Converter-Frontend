import { Component, Input } from '@angular/core';
import { ClipGenerationInterface } from "./clip-generation-interface/clip-generation-interface";
import { ContentView } from "./content-view/content-view";
import { ClipGenerationData } from '../models/clip-generation-data';
import { Clip, ClipService } from '../services/clip-service';

type ClipGenerationState = 'no-clips' | 'generating' | 'error' | 'ready'

@Component({
  selector: 'app-main',
  imports: [ClipGenerationInterface, ContentView],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  clipState: ClipGenerationState = 'no-clips'
  clips: Clip[] = []

  constructor(private clipService: ClipService) {}

  handleGenerateClips(clipData: ClipGenerationData) {
    this.clipState = 'generating'
    this.clipService.generateClips(clipData).subscribe({
      next: (clips) => {
        this.clips = clips
        this.clipState = 'ready'
      },
      error: () => {
        this.clipState = 'error'
      }
    })
  }
}
