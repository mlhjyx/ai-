import { useMemo } from "react";
import { geoGraticule, geoNaturalEarth1, geoPath } from "d3-geo";
import { Check, Layers, LocateFixed, ZoomIn, ZoomOut } from "lucide-react";
import { feature } from "topojson-client";
import countriesTopo from "world-atlas/countries-110m.json";
import { toneLabels } from "../schema/actionState";

const landFeature = {
  type: "FeatureCollection",
  features: feature(countriesTopo, countriesTopo.objects.countries).features.filter((country) => (
    country.properties?.name !== "Antarctica"
    && country.properties?.name !== "Fr. S. Antarctic Lands"
  )),
};

const regionStats = [
  { id: "north-america", name: "北美", total: "4,382", warm: 921, hot: 312, left: 12, top: 16 },
  { id: "europe", name: "欧洲", total: "5,916", warm: 1287, hot: 287, left: 72, top: 14, align: "right" },
  { id: "apac", name: "亚太", total: "4,812", warm: 942, hot: 163, left: 94, top: 38, align: "right" },
  { id: "middle-east", name: "中东", total: "1,532", warm: 286, hot: 58, left: 96, top: 62, align: "right" },
  { id: "south-america", name: "南美", total: "1,126", warm: 126, hot: 22, left: 26, top: 69, align: "center" },
];

const accountCoordinates = {
  acc_01: { lon: -97, lat: 37, pulse: true },
  acc_02: { lon: 10, lat: 51, pulse: true },
  acc_03: { lon: 104, lat: 1, pulse: true },
  acc_04: { lon: -82, lat: 34, pulse: false },
  acc_05: { lon: 18, lat: 60, pulse: false },
};

const connectionPairs = [
  ["acc_01", "acc_02", "hot"],
  ["acc_01", "acc_03", "warm"],
  ["acc_01", "acc_04", "cold"],
  ["acc_02", "acc_05", "hot"],
  ["acc_03", "acc_05", "warm"],
];

const ambientNodes = [
  [-151, 61, "cold"], [-123, 45, "warm"], [-100, 31, "hot"], [-79, 43, "hot"],
  [-47, -23, "warm"], [-73, -12, "warm"], [-3, 52, "hot"], [2, 48, "warm"],
  [31, 30, "cold"], [55, 25, "warm"], [77, 28, "warm"], [103, 35, "hot"],
  [139, 35, "cold"], [151, -33, "hot"], [174, -41, "hot"], [121, 14, "hot"],
  [24, -29, "cold"], [-58, -34, "warm"], [-70, -33, "warm"],
];

const ambientLinks = [
  [0, 1, "cold"], [1, 2, "warm"], [2, 3, "hot"], [1, 6, "cold"],
  [3, 6, "hot"], [6, 7, "hot"], [7, 8, "cold"], [8, 9, "warm"],
  [9, 10, "warm"], [10, 11, "hot"], [11, 12, "cold"], [11, 15, "hot"],
  [15, 13, "warm"], [13, 14, "hot"], [4, 5, "warm"], [5, 18, "cold"],
  [18, 17, "warm"], [17, 2, "cold"], [8, 16, "cold"], [16, 4, "warm"],
  [6, 10, "cold"], [9, 15, "cold"],
];

function projectPoint(projection, coordinates) {
  const projected = projection([coordinates.lon, coordinates.lat]);
  return projected ? { x: projected[0], y: projected[1] } : { x: 500, y: 280 };
}

function getPoint(projection, account) {
  return projectPoint(projection, accountCoordinates[account.id] || { lon: -20, lat: 10 });
}

function connectionPath(source, target) {
  const sx = source.x;
  const sy = source.y;
  const tx = target.x;
  const ty = target.y;
  const midY = Math.min(sy, ty) - 80;
  return `M ${sx} ${sy} C ${(sx + tx) / 2 - 80} ${midY}, ${(sx + tx) / 2 + 80} ${midY}, ${tx} ${ty}`;
}

export function CustomerRadar({ filteredAccounts, selectedAccountId, setSelectedAccountId, compact = false }) {
  const hotAccount = filteredAccounts.find((account) => account.id === selectedAccountId) || filteredAccounts[0];
  const accountById = Object.fromEntries(filteredAccounts.map((account) => [account.id, account]));
  const projection = useMemo(() => geoNaturalEarth1().fitExtent([[30, 52], [970, 510]], landFeature), []);
  const mapPath = useMemo(() => geoPath(projection), [projection]);
  const graticule = useMemo(() => geoGraticule().step([30, 30])(), []);
  const selectedPoint = hotAccount ? getPoint(projection, hotAccount) : { x: 500, y: 280 };

  return (
    <div className={compact ? "radar-panel compact" : "radar-panel"}>
      <div className="panel-heading">
        <div>
          <h2>客户雷达地图</h2>
        </div>
        <div className="radar-heading-actions">
          <button>按国家/地区查看</button>
          <button aria-label="图例">图例</button>
          <button aria-label="全屏">⌖</button>
        </div>
      </div>
      <div className="radar-region-tabs">
        {[
          ["全部", "18,642"],
          ["北美", "4,382"],
          ["欧洲", "5,916"],
          ["亚太", "4,812"],
          ["中东", "1,532"],
        ].map(([label, count], index) => (
          <button key={label} className={index === 0 ? "active" : ""}>{label}<span>{count}</span></button>
        ))}
      </div>
      <div className="radar-canvas">
        <svg className="dynamic-map" viewBox="0 0 1000 560" role="img" aria-label="动态客户雷达连接图">
          <defs>
            <radialGradient id="mapGlow" cx="30%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#1dd7a0" stopOpacity="0.34" />
              <stop offset="72%" stopColor="#0a2434" stopOpacity="0" />
            </radialGradient>
            <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="1000" height="560" fill="#061e2f" />
          <rect width="1000" height="560" fill="url(#mapGlow)" />
          <path className="map-graticule" d={mapPath(graticule)} />
          <path className="map-land-shape map-land-glow" d={mapPath(landFeature)} />
          <path className="map-land-shape" d={mapPath(landFeature)} />
          <g className="map-signal-links">
            {ambientLinks.map(([sourceIndex, targetIndex, tone]) => {
              const [sourceLon, sourceLat] = ambientNodes[sourceIndex];
              const [targetLon, targetLat] = ambientNodes[targetIndex];
              const source = projectPoint(projection, { lon: sourceLon, lat: sourceLat });
              const target = projectPoint(projection, { lon: targetLon, lat: targetLat });
              return <path key={`${sourceIndex}-${targetIndex}`} className={tone} d={connectionPath(source, target)} />;
            })}
          </g>
          <g className="map-connections">
            {connectionPairs.map(([sourceId, targetId, tone]) => {
              const source = accountById[sourceId];
              const target = accountById[targetId];
              if (!source || !target) return null;
              return <path key={`${sourceId}-${targetId}`} className={tone} d={connectionPath(getPoint(projection, source), getPoint(projection, target))} />;
            })}
          </g>
          <g className="map-ambient">
            {ambientNodes.map(([lon, lat, tone], index) => {
              const point = projectPoint(projection, { lon, lat });
              return <circle key={index} className={tone} cx={point.x} cy={point.y} r={tone === "hot" ? 7 : 5} />;
            })}
          </g>
          <g className="map-customer-dots">
            {filteredAccounts.map((account) => {
              const point = getPoint(projection, account);
              const selected = account.id === selectedAccountId;
              return (
                <g key={account.id} className={`${account.temperature} ${selected ? "selected" : ""}`} filter={selected ? "url(#softGlow)" : undefined}>
                  {selected && <circle cx={point.x} cy={point.y} r="36" className="selection-ring" />}
                  <circle cx={point.x} cy={point.y} r={selected ? 18 : 11} />
                  <circle cx={point.x} cy={point.y} r={selected ? 8 : 5} className="inner" />
                </g>
              );
            })}
          </g>
        </svg>

        {regionStats.map((region) => (
          <div
            key={region.id}
            className={`region-card ${region.id} ${region.align ? `anchor-${region.align}` : ""}`}
            style={{
              left: `${region.left}%`,
              top: `${region.top}%`,
            }}
          >
            <strong>{region.name} <span>{region.total}</span></strong>
            <em>温客户 <b>{region.warm}</b></em>
            <em>热客户 <b>{region.hot}</b></em>
          </div>
        ))}

        {filteredAccounts.map((account) => (
          <button
            key={account.id}
            className={`map-hit map-hit-${account.id} ${account.id === selectedAccountId ? "selected" : ""}`}
            style={{
              left: `calc(${getPoint(projection, account).x / 10}% - 21px)`,
              top: `calc(${getPoint(projection, account).y / 5.6}% - 21px)`,
            }}
            aria-label={`选择 ${account.company}`}
            title={account.company}
            onClick={() => setSelectedAccountId(account.id)}
          />
        ))}
        {hotAccount && (
          <div
            className="map-live-label"
            style={{
              left: `${Math.min(Math.max((selectedPoint.x + 62) / 10, 24), 58)}%`,
              top: `${Math.min(Math.max((selectedPoint.y + 26) / 5.6, 26), 58)}%`,
            }}
          >
            <strong>{hotAccount.company}</strong>
            <span>{toneLabels[hotAccount.temperature]} {hotAccount.score}分</span>
            <em>{hotAccount.country} · {hotAccount.industry}</em>
            <small>预计价值 $128,000</small>
            <small>活跃信号 3 天前</small>
          </div>
        )}
        <div className="map-control-stack" aria-label="地图控制">
          <button aria-label="放大地图" title="放大地图"><ZoomIn size={17} /></button>
          <button aria-label="缩小地图" title="缩小地图"><ZoomOut size={17} /></button>
          <button aria-label="定位选中客户" title="定位选中客户"><LocateFixed size={17} /></button>
          <button aria-label="切换图层" title="切换图层"><Layers size={17} /></button>
        </div>
        <button className="value-filter" type="button">
          <Check size={14} />
          仅看高价值机会
        </button>
        <div className="legend">
          <span><i className="legend-dot hot" />热客户</span>
          <span><i className="legend-dot warm" />温客户</span>
          <span><i className="legend-dot cold" />低匹配</span>
        </div>
      </div>
    </div>
  );
}
