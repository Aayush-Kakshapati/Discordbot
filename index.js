// Starts the bot client


// import env variables, file system and path modules
require('dotenv').config();
const fs = require('fs');
const path = require('path');


// connect to discord by importing modules: Client, Collection, GatewayIntentBits
const {Client, Collection, GatewayIntentBits,} = require('discord.js');

// create the bot
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});

// create collection to store commands
client.commands = new Collection();

// load commands
const commandPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(commandPath);

for(const folder of commandFolders){
    const folderPath = path.join(commandPath, folder);
    const commandFiles = fs.readdirSync(folderPath).filter(file=> file.endsWith('.js'))

for(const file of commandFiles){
    const filePath = path.join(folderPath, file);
    const command = require(filePath);

    if ('data' in command && 'execute' in command){
        client.commands.set(command.data.name, command);
    }
    else console.log(`[WARNING] Command at ${filePath} missing "data" or "execute".`)
}}

// load events
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(files=> files.endsWith('.js'));

for (const file of eventFiles){
    const filePath = path.join(eventsPath, file);
    const event = require(filePath);

    if(event.once){
        client.once(event.name, (...args) => event.execute(...args, client));
    }
    else{
        client.on(event.name, (...args)=> event.execute(...args, client));
    }
}


// logs in
client.login(process.env.DISCORD_TOKEN)
