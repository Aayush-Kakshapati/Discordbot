//play music

const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("play")
    .setDescription("Play a song from YouTube")
    .addStringOption((option) =>
      option
        .setName("query")
        .setDescription("YouTube link or song name")
        .setRequired(true)
    ),

  async execute(interaction) {
    const query = interaction.options.getString("query");
    await interaction.reply({
      content: `Attempting to play: **${query}**\n*(Music system setup coming soon!)*`,
      flags: 64,
    });
  },
};
