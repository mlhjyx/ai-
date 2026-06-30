# Design QA

final result: passed

## Source And Implementation

- Source visual truth path: `/Users/xin/Documents/ai获客/prototype/qa/source-visual-target.png`
- Previous comparison board: `/Users/xin/Documents/ai获客/prototype/qa/comparison-visual-qa.png`
- v0.4 implementation screenshot path: `/Users/xin/Documents/ai获客/prototype/qa/v04-dynamic-map-1487.png`
- v0.3 additional state screenshots:
  - `/Users/xin/Documents/ai获客/prototype/qa/v03-radar-list.png`
  - `/Users/xin/Documents/ai获客/prototype/qa/v03-actions-status.png`
  - `/Users/xin/Documents/ai获客/prototype/qa/v03-evidence-drawer.png`
  - `/Users/xin/Documents/ai获客/prototype/qa/v03-mobile.png`
  - `/Users/xin/Documents/ai获客/prototype/qa/v03-mobile-materials.png`
- v0.4 dynamic-map screenshots:
  - `/Users/xin/Documents/ai获客/prototype/qa/v04-dynamic-map-1487.png`
  - `/Users/xin/Documents/ai获客/prototype/qa/v04-dynamic-map-mobile-fixed.png`
- Local URL: `http://127.0.0.1:5173/`
- Viewports: desktop `1440 x 1024`, mobile `390 x 844`
- State: v0.3 增长作战台, 客户雷达列表筛选, 今日动作状态变化, 证据抽屉, mobile default state, mobile Product DNA state.

## Browser Path

- v0.3 QA used Playwright MCP against the running local Vite app.
- Local app title: `Prototype`.
- Framework overlay check: passed, `vite-error-overlay` count was `0`.
- Console warning/error capture: passed, no warning/error entries were captured during v0.3 desktop and mobile checks.

## Full-View Comparison Evidence

The v0.3 implementation preserves the accepted v0.2 product anatomy:

- dark command-deck sidebar with green active state,
- compact top filters and search,
- KPI strip,
- central customer radar surface,
- selected account route card,
- right-side priority action rail,
- lower operational analysis band visible in the first desktop viewport,
- Product DNA completeness and material gap surfaces.

The v0.4 radar is not a pasted map screenshot. The radar canvas contains no `<img>` element. It renders a dynamic SVG/HTML map layer: region statistic cards, customer points, selected customer pulse, curved connection paths, and the selected customer tooltip are all data-driven from the component state and mock account data.

## Focused Region Comparison Evidence

- `v03-radar-list.png` verifies graph/list mode, table sorting affordance, selected account sync, route recommendation explanation, alternative paths, and required materials.
- `v03-actions-status.png` verifies the canonical action state helper after changing an action into editing state.
- `v03-evidence-drawer.png` verifies the evidence chain drawer opens from the selected account.
- `v03-mobile.png` verifies the mobile default viewport, stacked filters, KPI cards, radar, route card, action rail, and lower analysis surfaces.
- `v03-mobile-materials.png` verifies icon navigation opens the Product DNA/materials view on mobile.
- `v04-dynamic-map-1487.png` verifies the desktop radar visual is now a dynamic connection map instead of a pasted image.
- `v04-dynamic-map-mobile-fixed.png` verifies the dynamic map keeps mobile width at `390px` with no horizontal overflow.

## Required Fidelity Surfaces

Fonts and typography:

- Passed. The prototype uses a system sans stack with Chinese fallbacks, compact dashboard hierarchy, clear table text, and no hero-scale marketing typography inside the working app surface.

Spacing and layout rhythm:

- Passed. The home route explanation remains compressed enough for the first viewport to keep the graph, route card, action rail, and lower operational band visible. The radar list, action page, evidence drawer, and Product DNA screen keep consistent dense spacing.

Colors and visual tokens:

- Passed. The interface keeps graphite navigation, emerald active states, cobalt route accents, amber warnings, coral blocked states, and lavender editing semantics. Action status colors are now driven by `src/schema/actionState.js`.

Dynamic map fidelity:

- Passed. The customer radar now renders `5` dynamic SVG connection paths, `5` dynamic customer dot groups, and `5` dynamic region cards. The radar canvas image count is `0`, so it is not using the previously cropped static map image.

Image quality and asset fidelity:

- Passed. No fake stock imagery or placeholder hero art is used. Graph, charts, table, and KPI panels are functional UI assets.

Copy and content:

- Passed. Front-end source was checked for forbidden customer-facing terms: `AI 中转站`, `私有化部署`, `API Gateway`, `开发信中心`, `自动群发`, `爬虫中心`. No matches remain in `prototype/src`.

## Interaction Checks

- Page identity: `http://127.0.0.1:5173/` loads with title `Prototype`.
- Blank-page check: passed; dashboard content includes `增长作战台` and `客户雷达`.
- 客户雷达: clicked `客户雷达` -> `列表`; customer table and selected route card rendered correctly.
- 今日动作: clicked `编辑`; action status helper rendered the editing state and toast feedback.
- 证据链: clicked `客户雷达` -> `证据` -> evidence item; drawer opened with selected customer evidence.
- Mobile: viewport `390 x 844`, document width `390`, body width `390`, no horizontal overflow.
- Dynamic radar check: desktop and mobile both reported `paths: 5`, `dots: 5`, `regionCards: 5`, `imageCount: 0`.
- Mobile navigation: icon-only nav now has `aria-label` and `title`; `产品资料` can be opened by accessible role/name.

## Build And Contract Checks

- `npm run build`: passed.
- Vite manual chunks split `recharts`, `@xyflow/react`, and `@tanstack/react-table`; no large-chunk warning remains.
- OpenAPI YAML parsed successfully with Python YAML: `13` paths and `20` schemas.
- Postman CLI was not installed on this machine, so Postman CLI validation was not available.
- Static map reference check: `rg -n "growth-map-target|<img|mapTarget" prototype/src` returns no matches.

## Findings

No actionable P0/P1/P2 issues remain.

## Patches Made During v0.3 QA

- Split `App.jsx` into `components`, `views`, `data`, and `schema`.
- Added canonical action state labels, transitions, and status class helper.
- Moved mock data to `src/data` and aligned IDs/statuses closer to API/DB contracts.
- Added accessible names and titles to mobile icon navigation.
- Added Vite manual chunk configuration for graph/chart/table dependencies.
- Regenerated v0.3 desktop and mobile QA screenshots.
- Replaced the pasted radar image approach with a data-driven dynamic map layer after user feedback.
- Removed the temporary static map asset from `prototype/src/assets`.
- Added mobile overflow constraints after the dynamic map pass.

## Follow-Up Polish

- P3: Add a compact bottom tab bar or horizontal labels for executive demo polish on mobile.
- P3: Convert prototype to TypeScript or add runtime schema validation once backend contract stabilizes.
- P3: Add loading, empty, error, permission, and review states for every page before real API integration.
