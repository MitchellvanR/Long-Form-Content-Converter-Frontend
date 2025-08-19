import { Component, Input } from '@angular/core';
import { Clip } from "./clip/clip";

@Component({
  selector: 'app-clip-list-view',
  imports: [Clip],
  templateUrl: './clip-list-view.html',
  styleUrl: './clip-list-view.css'
})
export class ClipListView {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'
  clipList: object[] = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}]
}
