// display user simple event info and button to navigate to event channel

const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");
const fs = require("fs");
const path = require("path");

// Path to events file
const eventsFile = path.join(__dirname, "../../data/events.json");

const EVENTS_CHANNEL_ID = "526801471761547296";

module.exports = {
  data: new SlashCommandBuilder()
    .setName("events")
    .setDescription("View the next upcoming events."),

  async execute(interaction) {
    // Read and parse events.json
    let events = [];
    if (fs.existsSync(eventsFile)) {
      events = JSON.parse(fs.readFileSync(eventsFile, "utf8"));
    }

    // If no events are found
    if (!events.length) {
      await interaction.reply({
        content: "There are no upcoming events right now. Check back later!",
        flags: 64,
      });

      return;
    }

    // Convert event date strings into comparable values (safe fallback)
    const parsedEvents = events.map((e) => {
      const date = Date.parse(e.date) ? new Date(e.date) : new Date();
      return { ...e, parsedDate: date };
    });

    // Sort by soonest date
    parsedEvents.sort((a, b) => a.parsedDate - b.parsedDate);

    // Get only the next 3
    const upcoming = parsedEvents.slice(0, 3);

    // Format message
    const embed = new EmbedBuilder()
      .setTitle("🎉 Upcoming Events")
      .setColor(0x00ae86)
      .setDescription(
        upcoming
          .map(
            (e, i) =>
              `**${i + 1}. ${e.title}**\n📅 ${e.date}\n📝 ${
                e.description
              }\n👤 ${e.createdBy}`
          )
          .join("\n\n")
      )
      .setFooter({ text: "Use the button below to view all events!" })
      .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("📅 View All Events")
        .setStyle(ButtonStyle.Link)
        .setURL(
          `https://discord.com/channels/${interaction.guild.id}/${EVENTS_CHANNEL_ID}`
        )
    );

    // Send ephemeral reply
    await interaction.reply({
      embeds: [embed],
      components: [row],
      flags: 64, // 64 = "EPHEMERAL" fla
    });
  },
};
