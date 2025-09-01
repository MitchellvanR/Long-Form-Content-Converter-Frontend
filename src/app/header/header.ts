import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TEXTCONTENT } from '../text-content';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  @Input() activeLanguage: 'NL' | 'EN' = 'NL'

  @Output() languageChange = new EventEmitter<'NL' | 'EN'>()
  @Output() logout = new EventEmitter<void>()

  get text() {
    return TEXTCONTENT[this.activeLanguage].header
  }

  toggleLanguage(lang: 'NL' | 'EN') {
    this.languageChange.emit(lang)
  }

  onLogout() {
    this.logout.emit()
  }
}
