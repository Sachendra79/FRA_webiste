// Atlas.tsx
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polygon,
  Popup,
  LayerGroup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Map, Filter, Download } from "lucide-react";

// Dummy data (replace with real GeoJSON or backend data)
const STATES = ["Madhya Pradesh", "Tripura", "Odisha", "Telangana"];

const DISTRICTS: Record<string, string[]> = {
  "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur"],
  Tripura: ["Agartala", "Udaipur", "Khowai"],
  Odisha: ["Rayagada", "Koraput", "Kalahandi"],
  Telangana: ["Adilabad", "Warangal", "Khammam"],
};

const TEHSILS: Record<string, string[]> = {
  Indore: ["Teh-1", "Teh-2", "Teh-3"],
  Bhopal: ["Teh-1", "Teh-2", "Teh-3"],
  Jabalpur: ["Teh-1", "Teh-2", "Teh-3"],
  Agartala: ["Teh-1", "Teh-2", "Teh-3"],
  Udaipur: ["Teh-1", "Teh-2", "Teh-3"],
  Khowai: ["Teh-1", "Teh-2", "Teh-3"],
  Rayagada: ["Teh-1", "Teh-2", "Teh-3"],
  Koraput: ["Teh-1", "Teh-2", "Teh-3"],
  Kalahandi: ["Teh-1", "Teh-2", "Teh-3"],
  Adilabad: ["Teh-1", "Teh-2", "Teh-3"],
  Warangal: ["Teh-1", "Teh-2", "Teh-3"],
  Khammam: ["Teh-1", "Teh-2", "Teh-3"],
};

const TRIBAL_GROUPS = ["Santal", "Munda", "Gond", "Kharia"];


const VILLAGES = [
  { id:"V1", name:"kalyansinghpur", centroid:[20.188,84.045], poly:[
    [20.194,84.028],[20.199,84.038],[20.197,84.049],
    [20.191,84.055],[20.184,84.052],[20.181,84.042],
    [20.187,84.032]
  ] },
  { id:"V2", name:"Ashokapur", centroid:[20.215,84.02], poly:[
    [20.223,84.004],[20.229,84.018],[20.227,84.028],
    [20.218,84.033],[20.209,84.031],[20.204,84.022],
    [20.211,84.010]
  ] },
  { id:"V3", name:"Karempur", centroid:[20.17,84.07], poly:[
    [20.171,84.055],[20.182,84.068],[20.183,84.081],
    [20.175,84.090],[20.163,84.092],[20.155,84.081],
    [20.158,84.065]
  ] },
  { id:"V4", name:"Raghunathpur", centroid:[20.205,84.09], poly:[
    [20.214,84.085],[20.225,84.096],[20.223,84.110],
    [20.210,84.118],[20.198,84.113],[20.194,84.100],
    [20.200,84.088]
  ] },
  { id:"V5", name:"Basantpur", centroid:[20.23,84.055], poly:[
    [20.238,84.045],[20.246,84.052],[20.244,84.065],
    [20.236,84.072],[20.226,84.069],[20.222,84.058],
    [20.228,84.048]
  ] }
];

// Claims with irregular polygons
const CLAIMS = [
  { id:128, claimant:"Bijaya", village:"Kandapada", status:"Approved", areaAcre:2.5, geom:[
    [20.192,84.038],[20.196,84.042],[20.198,84.048],
    [20.193,84.053],[20.187,84.051],[20.185,84.045]
  ] },
  { id:87, claimant:"Laxmi", village:"Ashokapur", status:"Pending", areaAcre:1.1, geom:[
    [20.219,84.013],[20.225,84.018],[20.222,84.026],
    [20.214,84.028],[20.209,84.021]
  ] },
  { id:231, claimant:"Mohanty", village:"Karempur", status:"Rejected", areaAcre:0.9, geom:[
    [20.173,84.067],[20.178,84.074],[20.174,84.081],
    [20.168,84.079],[20.165,84.072]
  ] },
  { id:402, claimant:"Lata", village:"Raghunathpur", status:"Approved", areaAcre:3.0, geom:[
    [20.212,84.095],[20.218,84.100],[20.215,84.108],
    [20.207,84.111],[20.202,84.103]
  ] },
  { id:512, claimant:"Mohit Das", village:"Basantpur", status:"Pending", areaAcre:1.8, geom:[
    [20.234,84.052],[20.240,84.056],[20.239,84.064],
    [20.232,84.067],[20.228,84.060]
  ] }
];

// Forest polygons (irregular, bigger areas)
const FOREST = [
  [
    [20.205,84.03],[20.213,84.035],[20.218,84.045],
    [20.215,84.055],[20.208,84.060],[20.198,84.064],
    [20.192,84.055],[20.195,84.040]
  ],
  [
    [20.16,84.02],[20.170,84.030],[20.175,84.045],
    [20.170,84.052],[20.158,84.055],[20.150,84.042],
    [20.152,84.028]
  ]
];

// Agriculture polygons
const AGRI = [
  [
    [20.205,84.08],[20.212,84.085],[20.215,84.092],
    [20.210,84.100],[20.202,84.098],[20.198,84.090]
  ],
  [
    [20.175,84.090],[20.182,84.095],[20.185,84.102],
    [20.180,84.108],[20.172,84.107],[20.168,84.098]
  ]
];

// Residential polygons (smaller, compact)
const RESI = [
  [
    [20.201,84.047],[20.206,84.050],[20.207,84.055],
    [20.202,84.058],[20.196,84.055],[20.195,84.050]
  ],
  [
    [20.168,84.050],[20.172,84.054],[20.171,84.059],
    [20.166,84.062],[20.162,84.058],[20.161,84.053]
  ]
];

// Ponds (add some more)
// Ponds represented as polygons (irregular, ~5–6 points each)
const PONDS = [
  { name:"Pond-1", poly:[
    [20.198,84.033],[20.200,84.034],[20.201,84.036],
    [20.199,84.037],[20.197,84.036],[20.196,84.034]
  ]},
  { name:"Pond-2", poly:[
    [20.177,84.061],[20.179,84.062],[20.180,84.064],
    [20.178,84.066],[20.176,84.065],[20.175,84.063]
  ]},
  { name:"Pond-3", poly:[
    [20.207,84.107],[20.209,84.108],[20.210,84.110],
    [20.208,84.112],[20.206,84.111],[20.205,84.109]
  ]},
  { name:"Pond-4", poly:[
    [20.232,84.065],[20.234,84.066],[20.235,84.068],
    [20.233,84.070],[20.231,84.069],[20.230,84.067]
  ]}
];


// Status color
const statusColor = (status: string) => {
  switch (status) {
    case "Approved":
      return "#22c55e";
    case "Pending":
      return "#f59e0b";
    case "Rejected":
      return "#ef4444";
    default:
      return "#6b7280";
  }
};

// Polygon style
const polyStyle = (color: string, opacity = 0.5, weight = 2) => ({
  color,
  weight,
  fillOpacity: opacity,
});

export default function Atlas() {
  const [layers, setLayers] = useState({
    villages: true,
    claims: true,
    forest: true,
    agri: true,
    res: true,
    ponds: true,
  });

  const [filters, setFilters] = useState({
    state: "",
    district: "",
    tehsil: "",
    village: "",
    tribal: "",
  });

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredVillages = filters.village
    ? VILLAGES.filter((v) => v.name === filters.village)
    : VILLAGES;

  const filteredClaims = filters.village
    ? CLAIMS.filter((c) => c.village === filters.village)
    : CLAIMS;

  return (
    <div className="min-h-screen bg-gradient-to-br from-government-blue-light to-white">
      <div className="container mx-auto p-6">
        {/* Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">FRA Atlas</h1>
          <p className="text-muted-foreground">
            Interactive geospatial visualization of Forest Rights Act
            implementation across India
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Controls Panel */}
          <Card className="p-4 bg-card shadow-card border border-card-border w-64 overflow-y-auto">
      {/* Layers Section */}
      <h2 className="text-lg font-bold mb-3">Filters</h2>
            <div className="space-y-3 text-sm">
              <select
                className="w-full border rounded p-2"
                value={filters.state}
                onChange={(e) =>
                  setFilters({ state: e.target.value, district: "", tehsil: "", village: "", tribal: "" })
                }
              >
                <option value="">Select State</option>
                {STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              {filters.state && (
                <select
                  className="w-full border rounded p-2"
                  value={filters.district}
                  onChange={(e) =>
                    setFilters({ ...filters, district: e.target.value, tehsil: "", village: "" })
                  }
                >
                  <option value="">Select District</option>
                  {DISTRICTS[filters.state].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              )}

              {filters.district && (
                <select
                  className="w-full border rounded p-2"
                  value={filters.tehsil}
                  onChange={(e) =>
                    setFilters({ ...filters, tehsil: e.target.value, village: "" })
                  }
                >
                  <option value="">Select Tehsil</option>
                  {TEHSILS[filters.district].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              )}

              {filters.tehsil && (
                <select
                  className="w-full border rounded p-2"
                  value={filters.village}
                  onChange={(e) => setFilters({ ...filters, village: e.target.value })}
                >
                  <option value="">Select Village</option>
                  {VILLAGES.map((v) => (
                    <option key={v.id} value={v.name}>{v.name}</option>
                  ))}
                </select>
              )}

              {filters.tehsil && (
                <select
                  className="w-full border rounded p-2"
                  value={filters.tribal}
                  onChange={(e) => setFilters({ ...filters, tribal: e.target.value })}
                >
                  <option value="">Select Tribal Group</option>
                  {TRIBAL_GROUPS.map((tg) => (
                    <option key={tg} value={tg}>{tg}</option>
                  ))}
                </select>
              )}
            </div>

      <h2 className="text-lg font-bold mb-3">Layers</h2>
      {Object.keys(layers).map((key) => (
        <label key={key} className="flex items-center space-x-2 mb-2">
          <input
            type="checkbox"
            checked={layers[key as keyof typeof layers]}
            onChange={() => toggleLayer(key as keyof typeof layers)}
          />
          <span className="capitalize">{key}</span>
        </label>
      ))}

      {/* Legend Section */}
      <h2 className="text-lg font-bold mt-6 mb-3">Legend</h2>
      <div className="space-y-2 text-sm">
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 inline-block bg-green-500 rounded-sm" />
          <span>Approved Claim</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 inline-block bg-yellow-500 rounded-sm" />
          <span>Pending Claim</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 inline-block bg-red-500 rounded-sm" />
          <span>Rejected Claim</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 inline-block bg-emerald-500 rounded-sm" />
          <span>Forest</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 inline-block bg-amber-400 rounded-sm" />
          <span>Agriculture</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 inline-block bg-gray-400 rounded-sm" />
          <span>Residential</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 inline-block bg-sky-400 rounded-sm" />
          <span>Ponds</span>
        </div>
      </div>
    </Card>

          {/* Map Section */}
          <div className="lg:col-span-3">
            <Card className="bg-card shadow-government border border-card-border overflow-hidden">
              <div className="p-4 border-b border-card-border bg-gradient-to-r from-government-blue-light to-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Map className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-foreground">
                      Interactive FRA Atlas
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-1" />
                      Filters
                    </Button>
                    <Button variant="government-outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="h-[600px] w-full">
                <MapContainer
                  center={[20.2, 84.04]}
                  zoom={11}
                  className="h-full w-full"
                  style={{ zIndex: 0 }}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                  {/* Villages */}
                  {layers.villages && (
                    <LayerGroup>
                      {VILLAGES.map((v) => (
                        <Polygon
                          key={v.id}
                          positions={v.poly as any}
                          pathOptions={{ color: "#6b7280", weight: 2, fillOpacity: 0 }}
                        >
                          <Popup>
                            <b>Village:</b> {v.name}
                          </Popup>
                        </Polygon>
                      ))}
                    </LayerGroup>
                  )}

                  {/* Claims */}
                  {layers.claims && (
                    <LayerGroup>
                      {CLAIMS.map((c) => (
                        <Polygon
                          key={c.id}
                          positions={c.geom as any}
                          pathOptions={polyStyle(statusColor(c.status))}
                        >
                          <Popup>
                            <div style={{ fontSize: "12px" }}>
                              <b>Claim ID:</b> {c.id}
                              <br />
                              <b>Claimant:</b> {c.claimant}
                              <br />
                              <b>Village:</b> {c.village}
                              <br />
                              <b>Status:</b> {c.status}
                              <br />
                              <b>Area:</b> {c.areaAcre} ac
                            </div>
                          </Popup>
                        </Polygon>
                      ))}
                    </LayerGroup>
                  )}

                  {/* Forest */}
                  {layers.forest && (
                    <LayerGroup>
                      {FOREST.map((poly, i) => (
                        <Polygon
                          key={i}
                          positions={poly as any}
                          pathOptions={polyStyle("#10b981")}
                        />
                      ))}
                    </LayerGroup>
                  )}

                  {/* Agriculture */}
                  {layers.agri && (
                    <LayerGroup>
                      {AGRI.map((poly, i) => (
                        <Polygon
                          key={i}
                          positions={poly as any}
                          pathOptions={polyStyle("#fbbf24")}
                        />
                      ))}
                    </LayerGroup>
                  )}

                  {/* Residential */}
                  {layers.res && (
                    <LayerGroup>
                      {RESI.map((poly, i) => (
                        <Polygon
                          key={i}
                          positions={poly as any}
                          pathOptions={polyStyle("#9ca3af")}
                        />
                      ))}
                    </LayerGroup>
                  )}

                  {/* Ponds */}
                  {layers.ponds && (
                    <LayerGroup>
                      {PONDS.map((p, i) => (
                        <Polygon
                          key={i}
                          positions={p.poly as any}
                          pathOptions={polyStyle("#38bdf8", 0.6, 2)}
                        >
                          <Popup>{p.name}</Popup>
                        </Polygon>
                      ))}
                    </LayerGroup>
                  )}
                </MapContainer>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};


