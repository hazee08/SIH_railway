"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card" // Updated Card import
import dynamic from "next/dynamic"; // Import dynamic from next
import {
  Train,
  Activity,
  AlertTriangle,
  MapPin,
  TrendingUp,
  Users,
  Settings,
  Bell,
  Menu,
  User,
  Download,
  Eye,
  Camera,
  Gauge,
  Box,
} from "lucide-react"
import { cn } from "@/lib/utils"
import ProceduralTrackViewer from "@/components/ProceduralTrackViewer"




type View = "monitoring" | "digital-twin" | "defects" | "mapping" | "analytics" | "alerts" | "logs" | "settings"

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<View>("monitoring")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Navbar */}
      <header className="border-b border-border px-6 py-4 bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Train className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="font-bold text-lg">RAIL-GUARD</h1>
                <p className="text-xs text-muted-foreground">Mission Control Center</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50">
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">Admin</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside
          className={cn(
            "w-64 border-r border-border bg-card transition-all duration-300",
            !sidebarOpen && "w-0 overflow-hidden",
          )}
        >
          <nav className="p-4 space-y-2">
            <NavItem
              icon={Activity}
              label="Live Monitoring"
              active={currentView === "monitoring"}
              onClick={() => setCurrentView("monitoring")}
            />
            <NavItem
              icon={Box}
              label="Digital Twin"
              active={currentView === "digital-twin"}
              onClick={() => setCurrentView("digital-twin")}
            />
            <NavItem
              icon={Camera}
              label="Defect Detection"
              active={currentView === "defects"}
              onClick={() => setCurrentView("defects")}
            />
            <NavItem
              icon={MapPin}
              label="Geo-Mapping"
              active={currentView === "mapping"}
              onClick={() => setCurrentView("mapping")}
            />
            <NavItem
              icon={TrendingUp}
              label="Analytics"
              active={currentView === "analytics"}
              onClick={() => setCurrentView("analytics")}
            />
            <NavItem
              icon={AlertTriangle}
              label="Alerts"
              active={currentView === "alerts"}
              onClick={() => setCurrentView("alerts")}
            />
            <NavItem
              icon={Users}
              label="Maintenance Logs"
              active={currentView === "logs"}
              onClick={() => setCurrentView("logs")}
            />
            <NavItem
              icon={Settings}
              label="Settings"
              active={currentView === "settings"}
              onClick={() => setCurrentView("settings")}
            />
          </nav>
        </aside>

        {/* Main Panel */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {currentView === "monitoring" && <LiveMonitoring />}
            {currentView === "digital-twin" && <DigitalTwin />}
            {currentView === "defects" && <DefectDetection />}
            {currentView === "mapping" && <GeoMapping />}
            {currentView === "analytics" && <Analytics />}
            {currentView === "alerts" && <Alerts />}
            {currentView === "logs" && <MaintenanceLogs />}
            {currentView === "settings" && <SettingsPanel />}
          </div>
        </main>

        {/* Right Sidebar - Live Alerts Feed */}
        <aside className="w-80 border-l border-border bg-card p-4 hidden xl:block overflow-auto">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Live Alerts Feed
          </h3>
          <div className="space-y-3">
            <AlertCard severity="critical" time="2 min ago" message="Track gauge deviation at KM 57.3" />
            <AlertCard severity="warning" time="15 min ago" message="Cant angle approaching threshold at KM 42.1" />
            <AlertCard severity="normal" time="1 hour ago" message="Routine inspection completed at KM 30.5" />
            <AlertCard severity="critical" time="2 hours ago" message="Missing fastener detected at KM 68.9" />
            <AlertCard severity="warning" time="3 hours ago" message="Track twist detected at KM 51.2" />
          </div>
        </aside>
      </div>
    </div>
  )
}

function NavItem({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: any
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm",
        active ? "bg-primary text-primary-foreground" : "hover:bg-secondary/50 text-muted-foreground",
      )}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  )
}

function AlertCard({
  severity,
  time,
  message,
}: { severity: "critical" | "warning" | "normal"; time: string; message: string }) {
  return (
    <div
      className={cn(
        "p-3 rounded-lg border text-sm",
        severity === "critical" && "bg-destructive/10 border-destructive/30",
        severity === "warning" && "bg-yellow-500/10 border-yellow-500/30",
        severity === "normal" && "bg-secondary/50 border-border",
      )}
    >
      <div className="flex items-start gap-2">
        <AlertTriangle
          className={cn(
            "w-4 h-4 mt-0.5 flex-shrink-0",
            severity === "critical" && "text-destructive",
            severity === "warning" && "text-yellow-500",
            severity === "normal" && "text-muted-foreground",
          )}
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground mb-1">{time}</p>
          <p className="font-medium leading-tight">{message}</p>
        </div>
      </div>
    </div>
  )
}

function LiveMonitoring() {
  const [latitude] = useState("12.9716"); // Example value
  const [longitude] = useState("77.5946"); // Example value

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-1">Live Track Monitoring</h2>
          <p className="text-muted-foreground">Real-time visualization of track parameters</p>
        </div>
        <Card className="p-4 flex flex-col justify-center items-center min-w-[220px] lg:ml-auto">
          <MapPin className="w-8 h-8 text-primary mb-2" />
          <div className="font-semibold text-lg">Track Location</div>
          <div className="text-sm text-muted-foreground">
            <span>Latitude: </span>
            <span className="font-mono">{latitude}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            <span>Longitude: </span>
            <span className="font-mono">{longitude}</span>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Track Gauge" value="1435.2 mm" status="normal" icon={Gauge} change="+0.1mm" />
        <MetricCard label="Cant Angle" value="4.2°" status="normal" icon={Activity} change="-0.3°" />
        <MetricCard label="Track Twist" value="1.8 mm/m" status="warning" icon={AlertTriangle} change="+0.5mm/m" />
        <MetricCard label="Alignment" value="98.5%" status="normal" icon={Activity} change="+1.2%" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Track Gauge Monitoring</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Reading</span>
              <span className="font-mono font-semibold">1435.2 mm</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-green-500 w-[85%]" />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Min: 1432mm</span>
              <span className="text-green-500 font-medium">Normal Range</span>
              <span>Max: 1438mm</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Cant Angle Monitoring</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Reading</span>
              <span className="font-mono font-semibold">4.2°</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-green-500 w-[70%]" />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Min: 0°</span>
              <span className="text-green-500 font-medium">Normal Range</span>
              <span>Max: 6°</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Real-Time Parameter Graph</h3>
        <div className="h-64 bg-secondary/30 rounded-lg flex items-center justify-center">
          <p className="text-muted-foreground">Live graph visualization (Track gauge, cant, twist over time)</p>
        </div>
      </Card>
    </div>
  );
}

function DigitalTwin() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-1">Digital Twin - 3D Track Model</h2>
        <p className="text-muted-foreground">Interactive 3D replica showing stress points and wear patterns</p>
      </div>

      <Card>
        <CardContent className="h-[500px] p-0 relative">
          <ProceduralTrackViewer />
          <div className="absolute top-4 right-4 flex gap-2">
            <Button size="sm" variant="secondary">
              <Eye className="w-4 h-4 mr-2" />
              View Mode
            </Button>
            <Button size="sm" variant="secondary">
              Reset View
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">High Stress Points</p>
              <p className="text-2xl font-bold">7</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Wear Patterns</p>
              <p className="text-2xl font-bold">12</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Eye className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Live Anomalies</p>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function DefectDetection() {
  const defects = [
    { id: 1, type: "Crack", location: "KM 57.3", confidence: 94, image: "/placeholder-crack.png", severity: "critical" },
    { id: 2, type: "Missing Fastener", location: "KM 68.9", confidence: 89, image: "/placeholder-MissingFastener.png", severity: "critical" },
    { id: 3, type: "Surface Wear", location: "KM 42.1", confidence: 76, image: "/placeholder-SurfaceWear.png", severity: "warning" },
    { id: 4, type: "Foreign Object", location: "KM 51.2", confidence: 82, image: "/placeholder-ForeignObject.png", severity: "warning" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-1">AI-Powered Defect Detection</h2>
        <p className="text-muted-foreground">Real-time visual inspection with confidence scoring</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {defects.map((defect) => (
          <Card key={defect.id}>
            <CardContent className="p-4 space-y-4">
              <div className="aspect-video bg-secondary/30 rounded-lg flex items-center justify-center overflow-hidden">
                <img src={defect.image} alt={defect.type} className="object-cover w-full h-full" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{defect.type}</h3>
                  <span
                    className={cn(
                      "px-2 py-1 rounded text-xs font-medium",
                      defect.severity === "critical" && "bg-destructive/20 text-destructive",
                      defect.severity === "warning" && "bg-yellow-500/20 text-yellow-500",
                    )}
                  >
                    {defect.severity}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{defect.location}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">AI Confidence</span>
                    <span className="font-semibold">{defect.confidence}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${defect.confidence}%` }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}




function GeoMapping() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-1">GPS-Integrated Geo-Mapping</h2>
        <p className="text-muted-foreground">Track anomalies with precise location data</p>
      </div>
 

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <div>
              <p className="text-sm text-muted-foreground">Critical Alerts</p>
              <p className="text-xl font-bold">5</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div>
              <p className="text-sm text-muted-foreground">Warnings</p>
              <p className="text-xl font-bold">12</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <div>
              <p className="text-sm text-muted-foreground">Normal</p>
              <p className="text-xl font-bold">143</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Total Monitored</p>
              <p className="text-xl font-bold">160 km</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

// ... (The rest of your component functions: Analytics, Alerts, MaintenanceLogs, SettingsPanel, MetricCard) remain the same
// Make sure to include them below this line.
function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-1">Historical Trends & Analytics</h2>
        <p className="text-muted-foreground">Predictive insights and performance tracking</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Avg Track Gauge</p>
          <p className="text-2xl font-bold">1435.1 mm</p>
          <p className="text-xs text-green-500 mt-1">↓ 0.2mm from last week</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Defects Detected</p>
          <p className="text-2xl font-bold">47</p>
          <p className="text-xs text-yellow-500 mt-1">↑ 12% from last month</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Maintenance Actions</p>
          <p className="text-2xl font-bold">38</p>
          <p className="text-xs text-green-500 mt-1">↑ 5 completed this week</p>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Track Gauge Variation Over Time</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={[
                { time: '10:00', gauge: 1435.1 },
                { time: '10:05', gauge: 1435.2 },
                { time: '10:10', gauge: 1435.0 },
                { time: '10:15', gauge: 1435.3 },
                { time: '10:20', gauge: 1435.2 },
              ]}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[1434.5, 1435.5]} unit=" mm" />
              <Tooltip />
              <Line type="monotone" dataKey="gauge" stroke="#16a34a" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
       <CardHeader><CardTitle>Cant Angle Changes</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={[
                { time: '10:00', cant: 4.2 },
                { time: '10:05', cant: 4.1 },
                { time: '10:10', cant: 4.3 },
                { time: '10:15', cant: 4.0 },
                { time: '10:20', cant: 4.2 },
              ]}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[3.5, 4.5]} unit="°" />
              <Tooltip />
              <Line type="monotone" dataKey="cant" stroke="#eab308" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="p-6 bg-primary/5 border-primary/30">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h3 className="font-semibold mb-1">Predictive Insight</h3>
            <p className="text-sm text-muted-foreground">
              High risk of defect in next 10 days at <strong className="text-foreground">KM marker 57</strong> based on
              historical wear patterns and current stress levels.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

function Alerts() {
  const alerts = [
    { id: 1, type: "Critical", message: "Track gauge deviation at KM 57.3", time: "2 min ago", status: "active" },
    { id: 2, type: "Critical", message: "Missing fastener detected at KM 68.9", time: "2 hours ago", status: "active" },
    { id: 3, type: "Warning", message: "Cant angle approaching threshold at KM 42.1", time: "15 min ago", status: "active" },
    { id: 4, type: "Warning", message: "Track twist detected at KM 51.2", time: "3 hours ago", status: "resolved" },
    { id: 5, type: "Normal", message: "Routine inspection completed at KM 30.5", time: "1 hour ago", status: "resolved" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-1">Alerts & Notifications</h2>
          <p className="text-muted-foreground">Monitor and manage system alerts</p>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Critical</p>
              <p className="text-2xl font-bold">2</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Warnings</p>
              <p className="text-2xl font-bold">1</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resolved Today</p>
              <p className="text-2xl font-bold">2</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={cn(
                "p-4 rounded-lg border flex items-center justify-between",
                alert.type === "Critical" && alert.status === "active" && "bg-destructive/10 border-destructive/30",
                alert.type === "Warning" && alert.status === "active" && "bg-yellow-500/10 border-yellow-500/30",
                alert.status === "resolved" && "bg-secondary/50 border-border opacity-60",
              )}
            >
              <div className="flex items-center gap-3">
                <AlertTriangle
                  className={cn(
                    "w-5 h-5",
                    alert.type === "Critical" && "text-destructive",
                    alert.type === "Warning" && "text-yellow-500",
                    alert.type === "Normal" && "text-muted-foreground",
                  )}
                />
                <div>
                  <p className="font-medium">{alert.message}</p>
                  <p className="text-sm text-muted-foreground">{alert.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "px-2 py-1 rounded text-xs font-medium",
                    alert.status === "active" && "bg-primary/20 text-primary",
                    alert.status === "resolved" && "bg-green-500/20 text-green-500",
                  )}
                >
                  {alert.status}
                </span>
                <Button size="sm" variant="ghost">
                  View
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function MaintenanceLogs() {
  const logs = [
    { id: 1, issue: "Track gauge adjustment required", location: "KM 57.3", assignedTo: "Team A", status: "in-progress", priority: "high" },
    { id: 2, issue: "Replace missing fastener", location: "KM 68.9", assignedTo: "Team B", status: "pending", priority: "high" },
    { id: 3, issue: "Surface wear inspection", location: "KM 42.1", assignedTo: "Team A", status: "completed", priority: "medium" },
    { id: 4, issue: "Remove foreign object", location: "KM 51.2", assignedTo: "Team C", status: "completed", priority: "medium" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-1">Team & Maintenance Logs</h2>
        <p className="text-muted-foreground">Track repair history and crew assignments</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-4"><p className="text-sm text-muted-foreground mb-1">Total Issues</p><p className="text-2xl font-bold">47</p></Card>
        <Card className="p-4"><p className="text-sm text-muted-foreground mb-1">In Progress</p><p className="text-2xl font-bold text-primary">1</p></Card>
        <Card className="p-4"><p className="text-sm text-muted-foreground mb-1">Pending</p><p className="text-2xl font-bold text-yellow-500">1</p></Card>
        <Card className="p-4"><p className="text-sm text-muted-foreground mb-1">Completed</p><p className="text-2xl font-bold text-green-500">45</p></Card>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          {logs.map((log) => (
            <div key={log.id} className="p-4 rounded-lg border bg-card flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{log.issue}</h3>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded text-xs font-medium",
                      log.priority === "high" && "bg-destructive/20 text-destructive",
                      log.priority === "medium" && "bg-yellow-500/20 text-yellow-500",
                    )}
                  >
                    {log.priority}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{log.location}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{log.assignedTo}</span>
                </div>
              </div>
              <span
                className={cn(
                  "px-3 py-1 rounded text-sm font-medium",
                  log.status === "in-progress" && "bg-primary/20 text-primary",
                  log.status === "pending" && "bg-yellow-500/20 text-yellow-500",
                  log.status === "completed" && "bg-green-500/20 text-green-500",
                )}
              >
                {log.status}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function SettingsPanel() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-1">Admin & Settings</h2>
        <p className="text-muted-foreground">System configuration and user management</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">User Access Control</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"><div><p className="font-medium">Admin Users</p><p className="text-sm text-muted-foreground">Full system access</p></div><span className="text-2xl font-bold">3</span></div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"><div><p className="font-medium">Inspectors</p><p className="text-sm text-muted-foreground">View and report access</p></div><span className="text-2xl font-bold">12</span></div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"><div><p className="font-medium">Viewers</p><p className="text-sm text-muted-foreground">Read-only access</p></div><span className="text-2xl font-bold">25</span></div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">API Integrations</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"><div><p className="font-medium">Railway Authority System</p><p className="text-sm text-muted-foreground">Connected</p></div><div className="w-2 h-2 rounded-full bg-green-500" /></div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"><div><p className="font-medium">Emergency Alert System</p><p className="text-sm text-muted-foreground">Connected</p></div><div className="w-2 h-2 rounded-full bg-green-500" /></div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"><div><p className="font-medium">Maintenance Scheduler</p><p className="text-sm text-muted-foreground">Connected</p></div><div className="w-2 h-2 rounded-full bg-green-500" /></div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">System Configuration</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between"><div><p className="font-medium">Alert Threshold - Track Gauge</p><p className="text-sm text-muted-foreground">Deviation limit for critical alerts</p></div><span className="font-mono">±3mm</span></div>
          <div className="flex items-center justify-between"><div><p className="font-medium">Alert Threshold - Cant Angle</p><p className="text-sm text-muted-foreground">Maximum angle before alert</p></div><span className="font-mono">6°</span></div>
          <div className="flex items-center justify-between"><div><p className="font-medium">AI Confidence Threshold</p><p className="text-sm text-muted-foreground">Minimum confidence for defect detection</p></div><span className="font-mono">75%</span></div>
        </div>
      </Card>
    </div>
  )
}

function MetricCard({
  label,
  value,
  status,
  icon: Icon,
  change,
}: {
  label: string
  value: string
  status: "normal" | "warning" | "critical"
  icon: any
  change: string
}) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", status === "normal" && "bg-green-500/20", status === "warning" && "bg-yellow-500/20", status === "critical" && "bg-destructive/20")}>
          <Icon className={cn("w-5 h-5", status === "normal" && "text-green-500", status === "warning" && "text-yellow-500", status === "critical" && "text-destructive")} />
        </div>
        <div className={cn("w-2 h-2 rounded-full", status === "normal" && "bg-green-500", status === "warning" && "bg-yellow-500", status === "critical" && "bg-destructive")} />
      </div>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-2xl font-bold mb-1">{value}</p>
      <p className="text-xs text-muted-foreground">{change}</p>
    </Card>
  )
}