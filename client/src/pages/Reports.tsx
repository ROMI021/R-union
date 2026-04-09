import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Rapports</h1>
        <p className="text-muted-foreground mt-1">Génération de rapports PDF</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Rapports</CardTitle>
          <CardDescription>Module en développement</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Contenu à venir...</p>
        </CardContent>
      </Card>
    </div>
  );
}
