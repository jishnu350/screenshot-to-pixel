export const contactEmail = "jishnumaniyani2003@gmail.com";

export function createContactEmailLink(name: string, email: string, message: string) {
  const subject = `Portfolio enquiry from ${name.trim()}`;
  const body = `${message.trim()}\n\nFrom: ${name.trim()}\nReply to: ${email.trim()}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
