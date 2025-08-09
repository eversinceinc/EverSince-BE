'use strict';

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::referral-code.referral-code', ({ strapi }) => ({
  
  async validate(ctx: any) {
    const { code, userId } = ctx.request.body;

    if (!code) {
      return ctx.badRequest('Referral code is required.');
    }

    // Find the referral code in the collection
    const referralCode = await strapi.db.query('api::referral-code.referral-code').findOne({
      where: { code: code },
      populate: { users_permissions_user: true },
    });

    // If referral code not found
    if (!referralCode) {
      return ctx.notFound('Invalid referral code.');
    }

    // Check if the user is applying their own code
    if (userId && referralCode.users_permissions_user && referralCode.users_permissions_user.id === userId) {
      return ctx.badRequest('You cannot use your own referral code.');
    }

    // Return the code details in a format your cart can use
    return ctx.send({
      code: referralCode.code,
      type: 'Referral',
      value: referralCode.value,
    });
  },
}));
