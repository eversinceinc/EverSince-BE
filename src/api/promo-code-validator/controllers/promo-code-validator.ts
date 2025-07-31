export default {
  /**
   * Custom controller to validate a promo code against the items in a cart.
   * @param {any} ctx - The Koa context.
   */
  async validate(ctx: any) {
    // The frontend sends the promo code and the full cart items array
    const { code, cartItems } = ctx.request.body;

    if (!code || !cartItems || !Array.isArray(cartItems)) {
      return ctx.badRequest('Promo code and cart items are required.');
    }

    // Find the promo code in the database, and load the "experiences" it is linked to
    const promoCode = await strapi.db.query('api::promo-code.promo-code').findOne({
      where: { code: code, isActive: true },
      populate: { experiences: true },
    });

    if (!promoCode) {
      return ctx.notFound('Promo code not found or is inactive.');
    }

    // Check if the promo code has expired
    if (promoCode.expiresAt && new Date(promoCode.expiresAt) < new Date()) {
      return ctx.badRequest('This promo code has expired.');
    }

    // Get the IDs of the experiences that this promo code is valid for
    const applicableExperienceDocumentIds = promoCode.experiences.map((exp: any) => exp.documentId);

    // Check which items in the user's cart are eligible for this promo code
    // An item is eligible if its ID is in the promo's list AND its type matches the promo's type
    const eligibleCartItems = cartItems.filter((item: any) =>
      applicableExperienceDocumentIds.includes(item.experienceDocumentId) && item.type === promoCode.type
    );

    if (eligibleCartItems.length === 0) {
      return ctx.badRequest('This promo code is not valid for any items in your cart.');
    }

    // If the code is valid, send back the details needed by the frontend
    return ctx.send({
      code: promoCode.code,
      type: promoCode.type,
      value: promoCode.value, // This is the discount or bonus percentage
      applicableItemIds: eligibleCartItems.map((item: any) => item.id),
    });
  },
};