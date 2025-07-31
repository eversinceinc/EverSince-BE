export default {
  routes: [
    {
      method: 'POST',
      path: '/magic-links/authenticate',
      handler: 'magic-link.authenticate',
      config: {
        policies: [],
        auth: false, // We set auth to false because we are authenticating the user here
      },
    },
  ],
};
