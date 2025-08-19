import { Component, Inject } from '@angular/core';
import { Clip as ClipCard } from "./clip/clip";
import { Clip as ClipData } from '../../../services/clip-service';
import { TEXTCONTENT } from '../../../text-content';

@Component({
  selector: 'app-clip-list-view',
  imports: [ClipCard],
  templateUrl: './clip-list-view.html',
  styleUrl: './clip-list-view.css'
})
export class ClipListView {
  constructor(
    @Inject('clips') public clipList: ClipData[],
    @Inject('activeLanguage') public activeLanguage: 'NL' | 'EN'
  ) {}

  get text() {
    return TEXTCONTENT[this.activeLanguage].contentView.clipList
  }
}
