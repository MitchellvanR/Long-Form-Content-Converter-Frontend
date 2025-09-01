import { PassedInitialConfig } from 'angular-auth-oidc-client';
import { CONSTANTS } from '../constants';

export const authConfig: PassedInitialConfig = {
  config: {
            authority: `https://cognito-idp.${CONSTANTS.COGNITO_REGION}.amazonaws.com/${CONSTANTS.USER_POOL_ID}`,
            redirectUrl: "http://localhost:4200",
            clientId: CONSTANTS.COGNITO_CLIENT_ID,
            scope: 'openid profile offline_access',
            responseType: 'code',
            silentRenew: true,
            useRefreshToken: true,
        }
}
