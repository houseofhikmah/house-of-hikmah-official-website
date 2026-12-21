import { validateContent } from "../lib/validation/validate";

const issues = validateContent();
for (const issue of issues) {
  const label = issue.level === "error" ? "ERROR" : "WARN";
  console[issue.level === "error" ? "error" : "warn"](`${label}: ${issue.message}`);
}

if (issues.some((issue) => issue.level === "error")) {
  process.exit(1);
}

console.log("Content validation passed.");
