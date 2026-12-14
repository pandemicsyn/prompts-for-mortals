---
id: "blender"
kind: "cantrip"
title: "The Sculptor"
subtitle: "Model a 3D prop in Blender via MCP"
school: "Transmutation"
rarity: "rare"
difficulty: 3
userLevel: "Practitioner"
icon: "blender"
reagents: ["Blender", "MCP for Blender", "An MCP-enabled coding agent"]
effect: "An editable Blender model, a portable GLB and a lit PNG preview of your prop."
stack: ["Blender", "MCP for Blender", "Python", "glTF"]
summary: "Describe a prop and watch it take shape in Blender. Your agent uses a community MCP bridge to model, inspect and refine it from several angles."
---
Model one original, game-ready prop in my open Blender session. Ask what object and style I want. If I leave it open, make a low-poly brass lantern with a crescent handle, beveled edges and glowing amber glass.

Use the community MCP for Blender integration. Read https://github.com/ahujasid/mcp-for-blender for setup. If disconnected, help me connect the local add-on and MCP client before editing. Ask before installing software. Verify the active file, inspect the scene and create a new named collection. Preserve my existing objects and save to a new file.

- Block out the silhouette with primitives. Inspect front, side and three-quarter views before adding details. Use Blender’s Python API through MCP for repeatable geometry. Keep parts editable and name objects and materials clearly.
- Set a sensible real-world scale and a pivot at the base. Check normals, duplicate vertices and unintended intersections. Use simple materials that survive glTF export. Create the geometry yourself without external asset services.
- Light the prop against a clean backdrop and render a three-quarter PNG. Save the editable .blend and export only the prop as a .glb. Reimport the GLB into a separate test scene to check scale, orientation and materials.

Show the preview, list the output paths and triangle count, and tell me how to adjust one distinctive feature. Flag anything you couldn’t verify.
