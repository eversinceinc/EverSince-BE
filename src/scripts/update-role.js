const bulkUpdateRolesWithLoop = async ({ strapi }) => {
  const NEW_ROLE_ID = 1; // Authenticated

  console.log("SUCCESS: The new looping script is running.");
  console.log("Starting script to update all users via a loop...");

  try {
    console.log('Fetching all user IDs...');
    const users = await strapi.db.query('plugin::users-permissions.user').findMany({
      select: ['id', 'username'],
    });

    if (!users || users.length === 0) {
      console.log('No users found to update.');
      return;
    }

    console.log(`Found ${users.length} users. Starting update loop...`);
    let updatedCount = 0;
    let errorCount = 0;

    for (const user of users) {
      try {
        await strapi.db.query('plugin::users-permissions.user').update({
          where: { id: user.id },
          data: { role: NEW_ROLE_ID },
        });
        updatedCount++;
      } catch (e) {
        console.error(`- FAILED to update user with ID: ${user.id}`, e);
        errorCount++;
      }
    }

    console.log('---');
    console.log('✅ Loop finished!');
    console.log(`Successfully updated: ${updatedCount} users.`);
    console.log(`Failed to update:   ${errorCount} users.`);

  } catch (error) {
    console.error('An error occurred while fetching users:', error);
  }
};

module.exports = bulkUpdateRolesWithLoop;