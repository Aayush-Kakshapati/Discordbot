const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder,
} = require("discord.js");
const fs = require("fs");
const path = require("path");
const { hasPermission } = require("../../utils/permissionCheck.js");

const eventsFile = path.join(__dirname, "../../data/events.json");

const EVENTS_CHANNEL_ID = "526801471761547296";

module.exports = {
  data: new SlashCommandBuilder()
    .setName("createevent")
    .setDescription("Create a new upcoming event (Admin only)")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption((option) =>
      option
        .setName("title")
        .setDescription("The name of the event")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName("date")
        .setDescription("The date of the event (e.g., 2025-11-02 18:00)")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName("description")
        .setDescription("A short description of the event")
        .setRequired(true)
    ),

  async execute(interaction) {
    if (!hasPermission(interaction, [], ["ManageGuild"])) {
      await interaction.reply({
        content: "You don’t have permission to use this command.",
        flags: 64,
      });
      return;
    }

    const title = interaction.options.getString("title");
    const date = interaction.options.getString("date");
    const description = interaction.options.getString("description");
    const createdBy = interaction.user.tag;

    // Load existing events
    let events = [];
    if (fs.existsSync(eventsFile)) {
      events = JSON.parse(fs.readFileSync(eventsFile, "utf8"));
    }

    // Add the new event
    const newEvent = { title, date, description, createdBy };
    events.push(newEvent);
    fs.writeFileSync(eventsFile, JSON.stringify(events, null, 2));

    // Build announcement embed
    const eventEmbed = new EmbedBuilder()
      .setTitle(`📢 New Event: ${title}`)
      .setDescription(description)
      .addFields(
        { name: "🗓️ Date", value: date, inline: true },
        { name: "👤 Created by", value: createdBy, inline: true }
      )
      .setColor(0x00ae86)
      .setTimestamp()
      .setFooter({ text: "Use /events to view all upcoming events" });

    // Try to send announcement in #events
    try {
      const channel = await interaction.client.channels.fetch(
        EVENTS_CHANNEL_ID
      );
      await channel.send({ embeds: [eventEmbed] });

      await interaction.reply({
        content: `Event **${title}** created and announced in <#${EVENTS_CHANNEL_ID}>!`,
        flags: 64,
      });
    } catch (error) {
      console.error("Error posting to #events channel:", error);

      const msg =
        error.code === 50013
          ? "I don’t have permission to post in the #events channel. Please check my channel permissions."
          : "Event saved, but failed to post in the events channel.";

      await interaction.reply({
        content: msg,
        flags: 64,
      });
    }
  },
};
