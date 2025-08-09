'use strict';

export default {
  routes: [
    {
      method: 'POST',
      path: '/referral-codes/validate',
      handler: 'referral-code-validator.validate',
      config: {
        auth: false,
      },
    },
  ],
};
