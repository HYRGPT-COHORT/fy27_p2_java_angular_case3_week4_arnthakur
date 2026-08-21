const GATEWAY = 'http://localhost:9999';

export const environment = {
  production: false,
  gatewayUrl: GATEWAY,
  authApi:    `${GATEWAY}/api/v1/users`,
  userApi:    `${GATEWAY}/api/v1/users`,
  projectApi: `${GATEWAY}/api/v1/projects`,
  issueApi:   `${GATEWAY}/api/v1/issues`,
};

