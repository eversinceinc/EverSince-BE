import { factories } from '@strapi/strapi';
import axios from 'axios';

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

        // 6. Send notification to Slack channel
        const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;

        if (slackWebhookUrl) {
          const { customerName, customerEmail, amount, paymentMethod, transactionId } = updatedOrder;
          
          const slackMessage = {
            text: `US$${amount} Received from ${customerName}!`,
            blocks: [
              {
                type: 'section',
                text: {
                  type: 'mrkdwn',
                  text: `:money_with_wings: *US$${amount} Received!* :money_with_wings:`,
                },
              },
              {
                type: 'divider',
              },
              {
                type: 'section',
                fields: [
                  { type: 'mrkdwn', text: `*User:*\n${customerName}` },
                  { type: 'mrkdwn', text: `*Email:*\n${customerEmail}` },
                  { type: 'mrkdwn', text: `*Order ID:*\n${customOrderId}` },
                  { type: 'mrkdwn', text: `*Amount:*\nUS$${amount}` },
                  { type: 'mrkdwn', text: `*Payment Method:*\n${paymentMethod}` },
                  { type: 'mrkdwn', text: `*Transaction ID:*\n${transactionId}` },
                ],
              },
            ],
          };

          await axios.post(slackWebhookUrl, slackMessage);
        } else {
          console.warn("SLACK_WEBHOOK_URL is not set. Skipping notification.");
        }

      } catch (error) {
        console.error("Error updating orderId after creation:", error);
      }
    }

    // 7. Return the final response.
    return response;
  }
}));
