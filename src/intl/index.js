import languages from 'misc/constants/languages';
import mixMessages from 'misc/intl/messages';
const DEFAULT_LANG = languages.en;

function getMessages(lang) {
  const defaultMessages = require('./messages.json');
  const ordersMessages = require('../pages/orders/intl/messages.json');
  const clientsMessages = require('../pages/clients/intl/messages.json');
  let messages;
  let ordersLangMessages;
  let clientsLangMessages;
  try {
    messages = lang === DEFAULT_LANG
      ? defaultMessages
      : require(`./messages.${lang.toLowerCase()}.json`);
  } catch (e) {
    messages = defaultMessages;
  }
  try {
    ordersLangMessages = lang === DEFAULT_LANG
      ? ordersMessages
      : require(`../pages/orders/intl/messages.${lang.toLowerCase()}.json`);
  } catch (e) {
    ordersLangMessages = ordersMessages;
  }
  try {
    clientsLangMessages = lang === DEFAULT_LANG
      ? clientsMessages
      : require(`../pages/clients/intl/messages.${lang.toLowerCase()}.json`);
  } catch (e) {
    clientsLangMessages = clientsMessages;
  }
  const mergedDefaultMessages = { ...defaultMessages, ...ordersMessages, ...clientsMessages };
  const mergedMessages = { ...messages, ...ordersLangMessages, ...clientsLangMessages };
  return mixMessages({
    defaultMessages: mergedDefaultMessages,
    messages: mergedMessages,
  });
}

export default getMessages;
