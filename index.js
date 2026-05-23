import { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } from "discord.js";

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// Slash команды
const commands = [
  new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Ban user")
    .addUserOption(o => o.setName("user").setDescription("User").setRequired(true)),

  new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kick user")
    .addUserOption(o => o.setName("user").setDescription("User").setRequired(true)),

  new SlashCommandBuilder()
    .setName("mute")
    .setDescription("Mute user (10 min)")
    .addUserOption(o => o.setName("user").setDescription("User").setRequired(true)),

  new SlashCommandBuilder()
    .setName("unmute")
    .setDescription("Unmute user")
    .addUserOption(o => o.setName("user").setDescription("User").setRequired(true))
].map(c => c.toJSON());

// регистрация команд
const rest = new REST({ version: "10" }).setToken(token);

await rest.put(Routes.applicationCommands(clientId), {
  body: commands
});

client.on("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// команды
client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const user = interaction.options.getUser("user");
  const member = await interaction.guild.members.fetch(user.id);

  if (interaction.commandName === "ban") {
    await member.ban();
    return interaction.reply("User banned");
  }

  if (interaction.commandName === "kick") {
    await member.kick();
    return interaction.reply("User kicked");
  }

  if (interaction.commandName === "mute") {
    await member.timeout(10 * 60 * 1000);
    return interaction.reply("User muted for 10 minutes");
  }

  if (interaction.commandName === "unmute") {
    await member.timeout(null);
    return interaction.reply("User unmuted");
  }
});

client.login(token);