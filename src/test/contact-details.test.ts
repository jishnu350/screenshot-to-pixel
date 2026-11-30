import { describe, expect, it } from "vitest";
import { contactEmail, createContactEmailLink } from "@/components/portfolio/contact-details";
describe("Portfolio email", () => {
  it("uses the user-confirmed recipient", () => {
    expect(contactEmail).toBe("jishnumaniyani2003@gmail.com");
    expect(createContactEmailLink("Alex", "alex@example.com", "Hello").split("?")[0]).toBe(
      "mailto:jishnumaniyani2003@gmail.com",
    );
  });
  it("encodes visitor input without injecting extra email fields", () => {
    const link = createContactEmailLink(
      "Alex & Sam",
      "alex@example.com",
      "Hello &bcc=other@example.com\nCan we talk?",
    );
    const params = new URLSearchParams(link.split("?")[1]);
    expect(params.get("subject")).toBe("Portfolio enquiry from Alex & Sam");
    expect(params.get("body")).toBe(
      "Hello &bcc=other@example.com\nCan we talk?\n\nFrom: Alex & Sam\nReply to: alex@example.com",
    );
    expect(params.has("bcc")).toBe(false);
  });
});
