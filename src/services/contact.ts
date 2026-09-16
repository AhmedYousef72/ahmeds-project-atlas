export type ContactPayload = { name:string; email:string; subject:string; message:string };
export async function submitContact(payload: ContactPayload) {
  if (!payload.name || !payload.email || !payload.subject || !payload.message) throw new Error("Please complete every field.");
  // TODO Phase 2: insert payload into contact_messages with Lovable Cloud.
  await new Promise((resolve) => setTimeout(resolve, 450));
  return { ok: true };
}
