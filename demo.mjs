import { equal } from "node:assert";
import { test } from "node:test";

// How many postcards are sent, in percent.
export const sentShare = (sent, total) => (sent / total) * 100;

// Who gets the postcard: the name in the form. A link may suggest a name.
export const recipient = (form, link) => form || link;

test("half of the postcards are sent", () => equal(sentShare(5, 10), 50));
test("a quarter of the postcards is sent", () => equal(sentShare(1, 4), 25));
test("the form names the recipient", () => equal(recipient("Bob", ""), "Bob"));
test("the form wins over the link", () => equal(recipient("Bob", "Ann"), "Bob"));
