import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DisbursementsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Décaissements</h1>
        <p className="text-muted-foreground mt-1">Gestion des décaissements avec double signature</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Décaissements</CardTitle>
          <CardDescription>Module en développement</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Contenu à venir...</p>
        </CardContent>
      </Card>
    </div>
  );
}
