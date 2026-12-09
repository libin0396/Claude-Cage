import brandMessageKeys from "./brand-message-keys.mjs";

let messages = {};
const brandedMessages = new Set(brandMessageKeys);

export function setMessages(catalog) {
  messages = catalog;
}

export function formatMessage(message, ...values) {
  return values.length ? message.replace(/\{(\d+)\}/g, (match, index) =>
    Number(index) < values.length ? String(values[index]) : match,
  ) : message;
}

export function translate(source, ...values) {
  let message = Object.hasOwn(messages, source) ? messages[source] : source;
  if (brandedMessages.has(source)) {
    message = message.replace(/(?:Claude )?Cage(?: 工作台)?/g, "克劳德工作台");
  }
  return formatMessage(message, ...values);
}
