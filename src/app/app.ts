import { Component, inject } from '@angular/core';
import { Header } from './header/header';
import { Main } from './main/main';
import { OidcSecurityService } from 'angular-auth-oidc-client';

@Component({
  selector: 'app-root',
  imports: [Header, Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'LFCC-Frontend-V2';
  activeLanguage: 'NL' | 'EN' = 'NL';
  private readonly oidcSecurityService = inject(OidcSecurityService);

  configuration$ = this.oidcSecurityService.getConfiguration();
  userData$ = this.oidcSecurityService.userData$;
  isAuthenticated = false;

  constructor() {
    const savedLang = localStorage.getItem('activeLanguage') as 'NL' | 'EN' | null;
    if (savedLang) this.activeLanguage = savedLang;
  }

  ngOnInit(): void {
    this.oidcSecurityService.checkAuth().subscribe(({ isAuthenticated }) => {
      this.isAuthenticated = isAuthenticated;
      console.log('Authenticated after checkAuth:', isAuthenticated);

      if (!isAuthenticated) {
        this.oidcSecurityService.authorize();
      }
    });
  }

  onLanguageChange(lang: 'NL' | 'EN') {
    this.activeLanguage = lang;
    localStorage.setItem('activeLanguage', lang);
  }
}
