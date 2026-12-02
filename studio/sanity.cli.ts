import { defineCliConfig } from "sanity/cli";
import { studioTarget } from "./env";

export default defineCliConfig({
  api: studioTarget(),
  deployment: { autoUpdates: true },
  typegen: {
    path: "../sanity/lib/queries.ts",
    schema: "schema.json",
    generates: "../sanity/sanity.types.ts",
  },
});
