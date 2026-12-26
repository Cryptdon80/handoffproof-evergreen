import { handleNetlify } from "../../api/_proof.mjs";

export default async (req) =>
  handleNetlify(req, { build: "Handoff", slug: "handoff", repo: "Cryptdon80/handoffproof-evergreen" });

export const config = { path: "/api/health" };
