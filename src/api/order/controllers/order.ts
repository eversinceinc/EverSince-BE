import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::order.order', ({ strapi }) => ({

  /**
   * This overrides the default 'create' action for the Order collection.
   * @param {object} ctx The Koa context.
   */
  async create(ctx) {
    const response = await super.create(ctx);

    // 2. The `response` object contains the newly created order data.
    const newOrder = response.data;

    if (newOrder && newOrder.id) {
      try {
        // 3. Generate the custom order ID.
        const customOrderId = `ES-${newOrder.id}`;

        // 4. Update the order using the documents service. This is safe here.
        const updatedOrder = await strapi.documents('api::order.order').update ({
					documentId: newOrder.documentId,
          data: {
            orderId: customOrderId,
          },
					status: 'published'
        });
        
        // 5. Update the orderId in the response object we send back to the user.
        response.data.orderId = updatedOrder.orderId;

      } catch (error) {
        console.error("Error updating orderId after creation:", error);
      }
    }

    // 6. Return the final response.
    return response;
  }
}));
