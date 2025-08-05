export default ({ env }) => {
  if (env('NODE_ENV') === 'production') {
    // Return the production configuration object
    return {
      jwt: {
        expiresIn: "30d",
      },
			'email': {
				config: {
					provider: 'strapi-provider-email-resend',
					providerOptions: {
						apiKey: env('RESEND_API_KEY'), // Use the API key from your .env file
					},
          settings: {
            defaultFrom: 'no-reply@eversince.club',
            defaultReplyTo: 'concierge@eversince.club',
          },
				},
			},
			upload: {
        config: {
          provider: 'aws-s3',
          providerOptions: {
            public: env.bool('UPLOAD_PUBLIC', true),
            s3Options: {
              credentials: {
                accessKeyId: env('AWS_ACCESS_KEY_ID'),
                secretAccessKey: env('AWS_ACCESS_SECRET'),
              },
              region: env('AWS_REGION'),                 
              params: {
                Bucket: env('AWS_BUCKET'),
                ACL: env('AWS_ACL', 'public-read'), // ACL is an S3 client parameter
              },
            },
            actionOptions: {
              upload: {},
              uploadStream: {},
              delete: {},
            },
          },
        },
        'strapi-import-export': {
          enabled: true,
          config: {
            // Server's public URL - used for media file URLs
            serverPublicHostname: 'https://your-server.com',
            // Maximum number of concurrent media downloads
            maxConcurrentDownloads: 5,
            // Other options...
          }
        }
      },
    };
  } else {
    // Return the development/default configuration object
    return {
      jwt: {
        expiresIn: "30d",
      },
			'email': {
				config: {
					provider: 'strapi-provider-email-resend',
					providerOptions: {
						apiKey: env('RESEND_API_KEY'),
					},
          settings: {
            defaultFrom: 'no-reply@eversince.club',
            defaultReplyTo: 'concierge@eversince.club',
          },
				},
			},
			upload: {
        config: {
          provider: 'aws-s3',
          providerOptions: {
            public: env.bool('UPLOAD_PUBLIC', true),
            s3Options: {
              credentials: {
                accessKeyId: env('AWS_ACCESS_KEY_ID'),
                secretAccessKey: env('AWS_ACCESS_SECRET'),
              },
              region: env('AWS_REGION'),                 
              params: {
                Bucket: env('AWS_BUCKET'),
                ACL: env('AWS_ACL', 'public-read'), // ACL is an S3 client parameter
              },
            },
            actionOptions: {
              upload: {},
              uploadStream: {},
              delete: {},
            },
          },
        },
      },
      'strapi-import-export': {
        enabled: true,
        config: {
          // Server's public URL - used for media file URLs
          serverPublicHostname: 'https://your-server.com',
          // Maximum number of concurrent media downloads
          maxConcurrentDownloads: 5,
          // Other options...
        }
      }
    };
  }
};