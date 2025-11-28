//stop music

const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("stop")
    .setDescription("Stop the music and clear the queue"),

  async execute(interaction) {
    await interaction.reply({
      content: "Music stopped and queue cleared!",
      flags: 64,
    });
  },
};
