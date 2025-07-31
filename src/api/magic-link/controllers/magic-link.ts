'use strict';

export default ({ strapi }: { strapi: any }) => ({
  /**
   * Controller to authenticate a user from a user ID and return a JWT.
   * @param {any} ctx - The Koa context. Using 'any' for simplicity, can be typed further.
   */
  async authenticate(ctx: any) {
    try {
      // Ensure the request body is an object with an 'id' property
      if (typeof ctx.request.body !== 'object' || !('id' in ctx.request.body)) {
        return ctx.badRequest('Request body must be an object with an "id" property.');
      }
      
      const { id } = ctx.request.body as { id: number };

      if (!id) {
        return ctx.badRequest('User ID is required.');
      }

      // Find the user by the provided ID
      const user = await strapi.query('plugin::users-permissions.user').findOne({ where: { id } });

      if (!user) {
        return ctx.notFound('User not found.');
      }

      // Generate a JWT for the found user
      const jwt = strapi.plugins['users-permissions'].services.jwt.issue({
        id: user.id,
      });

      // Return the JWT and the user data
      return ctx.send({
        jwt,
        user,
      });

    } catch (err) {
      if (err instanceof Error) {
        return ctx.badRequest(err.message);
      }
      return ctx.internalServerError('An unexpected error occurred.');
    }
  },
});
