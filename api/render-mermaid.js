import { exec } from "child_process";
import { writeFileSync } from "fs";
import path from "path";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ error: "Mermaid code is required" });
  }

  const inputFile = path.join("/tmp", "diagram.mmd");
  const outputFile = path.join("/tmp", "diagram.png");

  writeFileSync(inputFile, code);

  exec(`mmdc -i ${inputFile} -o ${outputFile}`, (error) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    res.setHeader("Content-Type", "image/png");
    res.sendFile(outputFile);
  });
}