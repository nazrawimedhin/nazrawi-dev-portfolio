// Keep draft preparation independent of the browser and email provider.
export function makeDraft(recipient: string, form: FormData) {
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const subject = read("subject");
  const body = [read("message"), "", read("name"), read("email")].join("\r\n").trim();
  return {
    text: [subject, body].filter(Boolean).join("\n\n"),
    uri: "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body),
  };
}
