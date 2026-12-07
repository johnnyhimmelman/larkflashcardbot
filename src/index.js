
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
  loggerLevel: lark.LoggerLevel.debug,
  includeRawInMessage: true,
  policy: {
    dmMode: 'open',
  },
});

channel.on('message', async (message) => {
  console.log('📩 MESSAGE RECEIVED:', message);

  if (message.chatType !== 'p2p') return;

  await channel.send(
    message.chatId,
    {
      markdown: `👋 Hello! I'm your Language Learning Bot.

I'm here to help you learn a new language through personalized flashcards.`
    },
    {
      replyTo: message.messageId,
    }
  );
});

channel.on('reject', (event) => {
  console.warn('⚠️ MESSAGE REJECTED:', event);
});

channel.on('error', (error) => {
  console.error('❌ LARK ERROR:', error);
});

channel.on('reconnecting', () => {
  console.warn('🔄 LARK RECONNECTING...');
});

channel.on('reconnected', () => {
  console.log('✅ LARK RECONNECTED');
});
