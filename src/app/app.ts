import { Component } from '@angular/core';
import { Header } from "./header/header";
import { Main } from "./main/main";

@Component({
  selector: 'app-root',
  imports: [Header, Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'LFCC-Frontend-V2';
  activeLanguage: 'NL' | 'EN' = 'NL'

  constructor() {
    const savedLang = localStorage.getItem('activeLanguage') as 'NL' | 'EN' | null
    if (savedLang) {
      this.activeLanguage = savedLang
    }
  }

  onLanguageChange(lang: 'NL' | 'EN') {
    this.activeLanguage = lang
    localStorage.setItem('activeLanguage', lang)
  }
}
