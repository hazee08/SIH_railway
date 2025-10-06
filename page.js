// src/app/page.js

// REMOVE the old import if it exists:
// import TrackViewer from '@/components/TrackViewer'; 


// ADD the new import:
import ProceduralTrackViewer from '@/components/ProceduralTrackViewer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40 p-4 sm:p-6 md:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">
          Digital Twin - Railway Monitoring Dashboard
        </h1>
        {/* ... other header content ... */}
      </header>

      <main className="grid flex-1 items-start gap-4 sm:py-0 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        {/* === CARD FOR 3D TRACK MODEL === */}
        <Card className="lg:col-span-2 xl:col-span-2">
          <CardHeader>
            <CardTitle>3D Track Model Visualization</CardTitle>
          </CardHeader>
          <CardContent>
            {/* REPLACE the old component with the new one */
            <ProceduralTrackViewer />}
          </CardContent>
        </Card>

        {/* --- Other Dashboard Cards --- */}
        {/* ... your other cards for sensor data, etc. ... */}
      </main>
    </div>
  );
}