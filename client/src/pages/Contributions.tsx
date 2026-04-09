import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContributionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gestion des Cotisations</h1>
        <p className="text-muted-foreground mt-1">Suivi des cotisations par caisse</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Cotisations</CardTitle>
          <CardDescription>Module en développement</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Contenu à venir...</p>
        </CardContent>
      </Card>
    </div>
  );
}
