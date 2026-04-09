import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus, AlertCircle } from "lucide-react";

const mockAids = [
  { id: 1, member: "Jean Dupont", type: "Deuil", status: "approved", amount: 500000, date: "2026-04-01" },
  { id: 2, member: "Marie Tagne", type: "Naissance", status: "pending", amount: 300000, date: "2026-04-05" },
  { id: 3, member: "Paul Nkomo", type: "Mariage", status: "verification", amount: 400000, date: "2026-04-08" },
];

export default function AidsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      approved: "bg-green-500",
      pending: "bg-yellow-500",
      verification: "bg-blue-500",
      rejected: "bg-red-500",
    };
    const labels: Record<string, string> = {
      approved: "Approuvée",
      pending: "En attente",
      verification: "En vérification",
      rejected: "Rejetée",
    };
    return <Badge className={badges[status]}>{labels[status]}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Demandes d'Aide</h1>
          <p className="text-muted-foreground mt-1">Gestion des aides sociales</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Nouvelle Demande
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Soumettre une Demande d'Aide</DialogTitle>
              <DialogDescription>Remplissez les informations de votre demande</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Type d'aide</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="deuil">Deuil</SelectItem>
                    <SelectItem value="naissance">Naissance</SelectItem>
                    <SelectItem value="mariage">Mariage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
                <Button className="bg-primary">Soumettre</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-600">
            <AlertCircle className="w-5 h-5" />
            Demandes en attente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-blue-600">2 demande(s) en attente de vérification</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Historique des Demandes</CardTitle>
          <CardDescription>Toutes les demandes d'aide</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAids.map(aid => (
              <div key={aid.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                <div>
                  <p className="font-medium">{aid.member}</p>
                  <p className="text-sm text-muted-foreground">{aid.type} - {aid.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold">{aid.amount.toLocaleString()} FCFA</p>
                  {getStatusBadge(aid.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
