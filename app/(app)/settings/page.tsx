"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  const [newToken, setNewToken] = useState("");
  const [csvFile, setCsvFile] = useState<File | null>(null);

  const updateToken = async () => {
    if (!newToken) return;
    const res = await fetch("/api/settings/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newToken }),
    });
    if (!res.ok) {
      toast.error("Failed to update token");
      return;
    }
    toast.success("Token updated for this session. Update DASHBOARD_TOKEN in Vercel.");
    setNewToken("");
  };

  const importCsv = async () => {
    if (!csvFile) return;
    const text = await csvFile.text();
    const res = await fetch("/api/import/csv", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ csv: text }),
    });
    if (!res.ok) {
      toast.error("CSV import failed");
      return;
    }
    toast.success("CSV imported");
    setCsvFile(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-gray-400">Manage security and data exports.</p>
      </div>

      <Card className="border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Change dashboard token</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            type="password"
            placeholder="New token"
            value={newToken}
            onChange={(event) => setNewToken(event.target.value)}
            className="bg-white/5 border-white/10 text-white"
          />
          <Button onClick={updateToken} className="bg-indigo-500 hover:bg-indigo-600">
            Update token
          </Button>
          <p className="text-xs text-gray-400">
            This updates your session cookie. Remember to update `DASHBOARD_TOKEN` in Vercel.
          </p>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Export data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button asChild className="bg-indigo-500 hover:bg-indigo-600">
            <a href="/api/export/json">Download JSON backup</a>
          </Button>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Import deals from CSV</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            type="file"
            accept=".csv"
            onChange={(event) => setCsvFile(event.target.files?.[0] ?? null)}
            className="bg-white/5 border-white/10 text-white"
          />
          <Button onClick={importCsv} className="bg-indigo-500 hover:bg-indigo-600">
            Import CSV
          </Button>
          <p className="text-xs text-gray-400">
            CSV columns: name, website, sector, stage, description, raise_amount, score, lead_source
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
