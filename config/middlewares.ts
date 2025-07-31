export default [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': [
            "'self'",
            'data:',
            'blob:',
            'market-assets.strapi.io',
            'dl.airtable.com',
            'develop-eversince-upload.s3.ap-east-1.amazonaws.com',
            'production-eversince-upload.s3.ap-east-1.amazonaws.com',
          ],
          'media-src': [
            "'self'",
            'data:',
            'blob:',
            'dl.airtable.com',
            'develop-eversince-upload.s3.ap-east-1.amazonaws.com',
            'production-eversince-upload.s3.ap-east-1.amazonaws.com',
          ],
          'script-src': [
            "'self'", 
            "'unsafe-inline'",
            "'http:localhost:1337'",
            "https://production-eversince.herokuapp.com"
          ],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
