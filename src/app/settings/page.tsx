import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { config } from "@/lib/config";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center p-6">
      <h1 className="sr-only">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3">
            <dt className="text-muted-foreground">Environment</dt>
            <dd className="justify-self-end">
              <Badge>{config.environment}</Badge>
            </dd>
            <dt className="text-muted-foreground">Commit</dt>
            <dd className="justify-self-end font-mono">{config.commit}</dd>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
