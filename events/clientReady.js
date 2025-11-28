// runs when the bot logs in

module.exports = {
  name: "clientReady",
  once: true,
  execute(client) {
    console.log(`✅ Logged in as ${client.user.tag}`);
  },
};
