import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AidsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Demandes d'Aide</h1>
        <p className="text-muted-foreground mt-1">Gestion des aides sociales</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Aides Sociales</CardTitle>
          <CardDescription>Module en développement</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Contenu à venir...</p>
        </CardContent>
      </Card>
    </div>
  );
}
