import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Paramètres</h1>
        <p className="text-muted-foreground mt-1">Configuration de l'application RÉUNION</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informations de la Réunion</CardTitle>
          <CardDescription>Paramètres généraux</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Nom de la Réunion</Label>
            <Input id="name" placeholder="Réunion Yaoundé" />
          </div>
          <div>
            <Label htmlFor="location">Localisation</Label>
            <Input id="location" placeholder="Yaoundé, Cameroun" />
          </div>
          <Button className="bg-primary">Sauvegarder</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Types d'Aides</CardTitle>
          <CardDescription>Paramétrez les types d'aides disponibles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Deuil</p>
              <p className="text-sm text-muted-foreground">Montant standard: 500 000 FCFA</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Naissance</p>
              <p className="text-sm text-muted-foreground">Montant standard: 300 000 FCFA</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Mariage</p>
              <p className="text-sm text-muted-foreground">Montant standard: 400 000 FCFA</p>
            </div>
          </div>
          <Button variant="outline">Ajouter un Type</Button>
        </CardContent>
      </Card>
    </div>
  );
}
