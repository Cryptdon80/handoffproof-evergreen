import { handleVercel } from "./_proof.mjs";

export default function handler(req, res) {
  return handleVercel(req, res, { build: "Handoff", slug: "handoff", repo: "Cryptdon80/handoffproof-evergreen" });
}
