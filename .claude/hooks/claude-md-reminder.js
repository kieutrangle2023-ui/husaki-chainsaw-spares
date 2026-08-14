// PostToolUse hook (Write|Edit): reminds Claude to update CLAUDE.md after edits
// to files that usually signal an architecture-level change in this project.
let data = "";
process.stdin.on("data", (chunk) => (data += chunk));
process.stdin.on("end", () => {
  try {
    const payload = JSON.parse(data);
    const filePath =
      (payload.tool_input && payload.tool_input.file_path) ||
      (payload.tool_response && payload.tool_response.filePath) ||
      "";

    const isImportantFile =
      filePath.endsWith("schema.prisma") ||
      filePath.endsWith("package.json") ||
      filePath.includes("next.config.") ||
      filePath.endsWith("middleware.ts") ||
      filePath.endsWith("seed.ts") ||
      (filePath.includes("actions") && filePath.endsWith(".ts")) ||
      filePath.endsWith("page.tsx") ||
      filePath.endsWith("route.ts") ||
      filePath.endsWith("layout.tsx");

    if (isImportantFile) {
      const message =
        "Ban vua sua file co the anh huong kien truc du an (" +
        filePath +
        "). Neu day la thay doi quan trong (model du lieu, route, script build/dev, " +
        "dependency chinh, luong cart/checkout...), hay cap nhat CLAUDE.md cho phu hop " +
        "truoc khi ket thuc.";

      process.stdout.write(
        JSON.stringify({
          hookSpecificOutput: {
            hookEventName: "PostToolUse",
            additionalContext: message,
          },
        })
      );
    }
  } catch {
    // Malformed input: stay silent, never block the tool call.
  }
});
