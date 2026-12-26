import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: { projectId: "y5o2okm4", dataset: "production" },
  // Hostname for `npm run deploy`, giving the editor an address like blanket-journal.sanity.studio.
  studioHost: "blanket-journal",
  deployment: { appId: "zlqhhf76fgxw8g0cacpfh0x1" },
});
