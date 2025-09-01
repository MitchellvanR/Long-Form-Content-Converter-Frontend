import { Component, inject } from '@angular/core';
import { Header } from './header/header';
import { Main } from './main/main';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { CONSTANTS } from './constants';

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

  logout() {
    this.oidcSecurityService.logoff().subscribe(() => {
      if (window.sessionStorage) {
        window.sessionStorage.clear();
      }

      window.location.href = `https://${CONSTANTS.COGNITO_DOMAIN}.auth.${CONSTANTS.COGNITO_REGION}.amazoncognito.com/logout?client_id=${CONSTANTS.COGNITO_CLIENT_ID}&logout_uri=${window.location.origin}`;
    })
  }

  onLanguageChange(lang: 'NL' | 'EN') {
    this.activeLanguage = lang;
    localStorage.setItem('activeLanguage', lang);
  }
}
