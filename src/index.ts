import { WorkerEntrypoint } from "cloudflare:workers";
import { Hono } from "hono";

import { email } from "./email-inbound";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/lolo", (c) => {
	const lolo = { lolo: "lolo" };
	console.log(c.env);

	return c.json(lolo);
});

export default {
	fetch: app.fetch,
	email
} satisfies ExportedHandler<CloudflareBindings>;

// export default class extends WorkerEntrypoint<CloudflareBindings> {
// 	fetch = app.fetch;
// 	email(message: any, env: CloudflareBindings, ctx: any) {
// 		return email(message, env, ctx);
// 	}
// }
