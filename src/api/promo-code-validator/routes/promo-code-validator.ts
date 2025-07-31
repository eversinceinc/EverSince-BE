export default {
  routes: [
    {
      method: 'POST',
      path: '/promo-codes/validate',
      handler: 'promo-code-validator.validate',
      config: {
        // By default, routes are private. 
        // We set auth to false to make this a public route that can be called
        // before a user is fully authenticated for checkout.
        auth: false, 
      }
    },
  ],
};