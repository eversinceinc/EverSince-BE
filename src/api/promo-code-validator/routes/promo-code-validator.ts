export default {
  routes: [
    {
      method: 'POST',
      path: '/promo-codes/validate',
      handler: 'promo-code-validator.validate',
      config: {
        auth: false, 
      }
    },
  ],
};