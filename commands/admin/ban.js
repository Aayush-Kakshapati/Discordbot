// user ban function

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Ban a user from the server.")
    .addUserOption((option) =>
      option
        .setName("target")
        .setDescription("The user to ban")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers), // Only mods/admins

  async execute(interaction) {
    const user = interaction.options.getUser("target");
    const member = interaction.guild.members.cache.get(user.id);

    if (!member) {
      return interaction.reply({
        content: "User not found in this server.",
        ephemeral: true,
      });
    }

    try {
      await member.ban({ reason: `Banned by ${interaction.user.tag}` });
      await interaction.reply({
        content: `Successfully banned **${user.tag}**`,
        ephemeral: true,
      });
    } catch (error) {
      console.error(error);
      await interaction.reply({
        content: "Failed to ban the user. Check permissions.",
        ephemeral: true,
      });
    }
  },
};
