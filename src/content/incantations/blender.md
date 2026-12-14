---
id: "blender"
kind: "cantrip"
title: "The Sculptor"
subtitle: "Model a 3D prop in Blender via MCP"
school: "Transmutation"
rarity: "rare"
difficulty: 3
userLevel: "Apprentice"
icon: "blender"
topics: ["3D modeling", "Props"]
aliases: ["model", "modelling", "sculpting", "mesh", "3D assets", "glb", "rendering"]
reagents: ["A Windows, Mac or Linux computer", "Claude or Codex", "A workspace without sensitive files"]
effect: "An editable Blender model, a portable GLB and a lit PNG preview of your prop."
stack: ["Blender", "Blender MCP", "Python", "glTF"]
summary: "Never opened Blender? Your agent will help you install it, connect it to Claude or Codex and turn a description into your first 3D model."
---
Help me make my first 3D model in Blender. Assume I’ve never used a terminal or Blender. Start by checking what’s already installed. Ask which operating system and Claude or Codex app I use if you can’t tell. Skip steps that already work.

## Get me ready

1. Read and follow Blender’s current setup guide at https://www.blender.org/lab/mcp-server/ for my computer and agent. If you can’t open it, ask me to share the instructions. Explain that MCP lets the agent run code in Blender with access to my files. Help me choose a virtual machine or a computer without sensitive data.
2. Check the guide’s version requirements. If needed, help me download and install Blender from https://www.blender.org/download/. Ask before installing software or changing settings. Do what you can for me. For manual steps, tell me where to click, what to paste and what I should see, one step at a time.
3. Help me open and save a new General scene. Follow the guide to connect Blender to my agent. Before any restart, give me a short message to paste when I return. Verify the connection by naming the objects in my scene. Troubleshoot with me before editing if that fails.

## Make the model

Ask what object and style I want. If I leave it open, make a low-poly brass lantern with a crescent handle, beveled edges and glowing amber glass.

Verify the active file and create a new named collection. Preserve my existing objects and save to a new file.

- Block out the silhouette with primitives. Inspect front, side and three-quarter views before adding details. Use Blender’s Python API through MCP for repeatable geometry. Keep parts editable and name objects and materials clearly.
- Set a sensible real-world scale and a pivot at the base. Check normals, duplicate vertices and unintended intersections. Use simple materials that survive glTF export. Create the geometry yourself without external asset services.
- Light the prop against a clean backdrop and render a three-quarter PNG. Save the editable .blend and export only the prop as a .glb. Reimport the GLB into a separate test scene to check scale, orientation and materials.

Show the preview and where to find each file. Walk me through reopening the model, orbiting the view, zooming and changing one material. Report the triangle count. Flag anything you couldn’t verify.
