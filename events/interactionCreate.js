// handles slash commands and buttons
const { isRateLimited } = require("../utils/rateLimitter.js");

module.exports = {
  name: "interactionCreate",

  async execute(interaction, client) {
    // Check if it's a slash command (not a button or menu)
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    // Safety check — command exists?
    if (!command) {
      console.error(`No command matching ${interaction.commandName} found.`);
      return;
    }

    if (isRateLimited(interaction.user.id)) {
      await interaction.reply({
        content: "⏳ You’re using commands too quickly. Please wait a minute.",
        flags: 64,
      });
      return;
    }

    try {
      // Execute the command
      await command.execute(interaction, client);
    } catch (error) {
      console.error(`Error executing ${interaction.commandName}:`, error);
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({
          content: "There was an error executing that command.",
          ephemeral: true,
        });
      } else {
        await interaction.reply({
          content: "There was an error executing that command.",
          ephemeral: true,
        });
      }
    }
  },
};
