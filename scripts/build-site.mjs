import { execFileSync } from "node:child_process";
import { access, cp, readFile, rm } from "node:fs/promises";
import { validate } from "../contratos/lib/catalog.mjs";

const source = "contratos/data/alertas.json";
const data = JSON.parse(await readFile(source, "utf8"));
validate(data);

execFileSync(process.execPath, [process.env.npm_execpath, "run", "build", "--prefix", "contratos"], {
  stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" }
});

const output = "dist/contratos";
await rm("dist", { recursive: true, force: true });
await cp("public", "dist", { recursive: true });
await cp("contratos/out", output, { recursive: true });
await cp(source, output + "/alertas.json");
for (const route of ["", "metodologia/", ...data.alertas.map(row => row.id + "/")]) {
  await access(output + "/" + route + "index.html");
}
console.log("Publicación estática preparada en dist/ con %d fichas.", data.alertas.length);
