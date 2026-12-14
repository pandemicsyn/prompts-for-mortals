---
id: "data"
kind: "cantrip"
title: "The Scrying Glass"
subtitle: "Explore local data with DuckDB-Wasm"
school: "Divination"
rarity: "rare"
difficulty: 3
userLevel: "Practitioner"
icon: "data"
topics: ["Data", "Charts"]
aliases: ["visualization", "analytics", "analysis", "dashboard", "spreadsheet", "csv", "json", "parquet", "offline"]
reagents: ["Node LTS", "pnpm", "A CSV, JSON or Parquet file"]
effect: "A private browser workspace for filtering files, running SQL, and exporting charts."
stack: ["DuckDB-Wasm", "Observable Plot", "React", "Vite", "TypeScript"]
summary: "Drop a file into the browser and go from raw rows to a chart. DuckDB-Wasm runs the queries on your device."
---
Build a local data explorer with DuckDB-Wasm, Observable Plot, React, Vite and strict TypeScript. Ask what question I want to answer. Include a tiny sample dataset so I can explore immediately.

Before installing, list the project under packages in the parent pnpm-workspace.yaml. Set minimumReleaseAge to 4320 and resolutionMode to highest. Allow no age exceptions.

- Accept CSV, JSON and Parquet via drag and drop or a file picker. Show inferred types, row counts, missing values and a paginated preview. Explain parse errors in plain English.
- Suggest charts based on column types. Let me filter rows, edit the SQL behind a chart and export the result as SVG.
- Run queries in a Web Worker. Bundle the worker, Wasm and any required JSON and Parquet extensions locally. Preload them before accepting files, disable remote extension downloads and block outbound requests during analysis. Keep files in memory. Add a “Clear data” button that releases the loaded files.

Before feature work, add a check script for type checks, lint, format checks and Vitest. Test a fixture of each format, verify a filtered total and import all three formats after disconnecting the network on first load. Run pnpm check and pnpm build. Show me how to run it and reproduce the sample result.
