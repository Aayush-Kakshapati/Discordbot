// commands/general/help.js
const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Lists all available commands."),

  async execute(interaction) {
    const member = interaction.member;

    if (member.permissions.has(PermissionFlagsBits.Administrator)) {
      await interaction.reply({
        content: `**Admin Commands**
- /help — Show this message
- /ban — Ban a user
- /kick — Kick a user
- /event — Manage events
- /play — Play music`,
        ephemeral: true,
      });
    } else if (member.roles.cache.some((role) => role.name === "Moderator")) {
      await interaction.reply({
        content: `**Moderator Commands**
- /help — Show this message
- /ban — Ban a user
- /event — View & announce events`,
        ephemeral: true,
      });
    } else {
      await interaction.reply({
        content: `**User Commands**
- /help — Show this message
- /event — View upcoming events
- /play — Play music (if available)
- /links — Useful links`,
        ephemeral: true,
      });
    }
  },
};
