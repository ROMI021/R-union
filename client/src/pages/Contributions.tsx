import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus, TrendingUp, AlertCircle } from "lucide-react";

const mockCaisses = [
  { name: "Secours", balance: 1250000, target: 2000000 },
  { name: "Épargne", balance: 1200000, target: 1500000 },
];

export default function ContributionsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des Cotisations</h1>
          <p className="text-muted-foreground mt-1">Suivi des cotisations par caisse</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Enregistrer une Cotisation
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Enregistrer une Cotisation</DialogTitle>
              <DialogDescription>Enregistrez une nouvelle cotisation pour un membre</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Membre</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un membre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jean">Jean Dupont</SelectItem>
                    <SelectItem value="marie">Marie Tagne</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Caisse</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une caisse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="secours">Secours</SelectItem>
                    <SelectItem value="epargne">Épargne</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
                <Button className="bg-primary">Enregistrer</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <AlertCircle className="w-5 h-5" />
            Alertes de Retard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-red-600">2 cotisation(s) en retard</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockCaisses.map(caisse => (
          <Card key={caisse.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Caisse {caisse.name}</span>
                <TrendingUp className="w-5 h-5 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Solde actuel</p>
                <p className="text-2xl font-bold text-foreground">
                  {caisse.balance.toLocaleString()} FCFA
                </p>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm text-muted-foreground">Objectif</p>
                  <p className="text-sm font-medium">
                    {Math.round((caisse.balance / caisse.target) * 100)}%
                  </p>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${Math.min((caisse.balance / caisse.target) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
