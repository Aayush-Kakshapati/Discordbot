// pause music

const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("pause")
    .setDescription("Pause the current song"),

  async execute(interaction) {
    await interaction.reply({
      content: "Music paused! *(Feature not yet connected to a player)*",
      flags: 64,
    });
  },
};
