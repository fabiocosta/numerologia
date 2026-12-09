import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./resolve-extensionless-ts.mjs", pathToFileURL("./scripts/"));
