import { Component, Input } from '@angular/core';
import { ClipGenerationInterface } from "./clip-generation-interface/clip-generation-interface";
import { ContentView } from "./content-view/content-view";
import { TEXTCONTENT } from '../text-content';

@Component({
  selector: 'app-main',
  imports: [ClipGenerationInterface, ContentView],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'
}
