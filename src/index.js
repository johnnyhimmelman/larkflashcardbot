
import 'dotenv/config';
import * as lark from '@larksuiteoapi/node-sdk';

const { LARK_APP_ID, LARK_APP_SECRET } = process.env;

if (!LARK_APP_ID || !LARK_APP_SECRET) {
  throw new Error('Missing Lark application credentials.');
}

const channel = lark.createLarkChannel({
  appId: LARK_APP_ID,
  appSecret: LARK_APP_SECRET,
  domain: lark.Domain.Lark,
  loggerLevel: lark.LoggerLevel.info,
  policy: {
    dmMode: 'open',
  },
});

channel.on('message', async (message) => {
  // Only respond to private conversations.
  if (message.chatType !== 'p2p') return;

  console.log('Incoming message:', message.content);

  await channel.send(
    message.chatId,
    {
      markdown: `👋 Hello! I'm your Language Learning Bot.

I'm here to help you learn a new language through personalized flashcards.

We'll get your learning profile set up soon!`
    },
    {
      replyTo: message.messageId,
    }
  );
});

channel.on('error', (error) => {
  console.error('Lark error:', error);
});

await channel.connect();

console.log(`Connected to Lark as ${channel.botIdentity?.name}`);

process.on('SIGINT', async () => {
  await channel.disconnect();
  process.exit(0);
});
