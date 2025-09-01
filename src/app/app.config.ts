import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { CONSTANTS } from './constants';

import { provideHttpClient } from '@angular/common/http';
import { provideAuth } from 'angular-auth-oidc-client';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAuth({
      config: {
        authority: `https://cognito-idp.${CONSTANTS.COGNITO_REGION}.amazonaws.com/${CONSTANTS.USER_POOL_ID}`,
        redirectUrl: window.location.origin,
        clientId: CONSTANTS.COGNITO_CLIENT_ID,
        scope: 'openid email profile',
        responseType: 'code',
        silentRenew: true,
        useRefreshToken: true,
      },
    }),
  ]
};
