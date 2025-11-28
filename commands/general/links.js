// display links of socials

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("links")
    .setDescription("Get useful server or community links."),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle("🔗 Useful Links")
      .setDescription(
        `
**Community**
• Discord Server Invite - https://discord.gg/2AM (need to replace)

**Socials**
• YouTube - https://youtube.com/2AMesportsNepal (need to replace)

`
      )
      .setColor(0x00ae86)
      .setFooter({ text: "Stay connected with our community!" });

    await interaction.reply({ embeds: [embed], flags: 64 });
  },
};
