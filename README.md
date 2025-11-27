# Mermaid Vercel API

This project provides an API endpoint to render Mermaid diagrams as PNG images using Vercel.

## How to use
1. Deploy this project on Vercel.
2. Send a POST request to `/api/render-mermaid` with JSON body:
   ```json
   { "code": "graph TD; A-->B; B-->C; C-->A;" }
   ```
3. The API will return a PNG image.
