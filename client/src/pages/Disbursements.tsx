import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, CheckCircle2 } from "lucide-react";

const mockDisbursements = [
  { id: 1, member: "Jean Dupont", amount: 500000, date: "2026-04-01", status: "completed", signatures: 2 },
  { id: 2, member: "Marie Tagne", amount: 300000, date: "2026-04-05", status: "pending", signatures: 1 },
];

export default function DisbursementsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Décaissements</h1>
          <p className="text-muted-foreground mt-1">Gestion des décaissements avec double signature</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Nouveau Décaissement
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Initier un Décaissement</DialogTitle>
              <DialogDescription>Sélectionnez une demande d'aide approuvée</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Demande d'aide</Label>
                <select className="w-full border rounded-md p-2">
                  <option>Jean Dupont - Deuil - 500 000 FCFA</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
                <Button className="bg-primary">Créer</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Décaissements en Attente de Signature</CardTitle>
          <CardDescription>Demandes approuvées en attente de double signature</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockDisbursements.filter(d => d.status === "pending").map(disb => (
              <div key={disb.id} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <p className="font-medium">{disb.member}</p>
                    <p className="text-sm text-muted-foreground">{disb.amount.toLocaleString()} FCFA</p>
                  </div>
                  <Badge className="bg-yellow-500">Signature {disb.signatures}/2</Badge>
                </div>
                <Button className="w-full bg-primary">Signer</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Décaissements Complétés</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockDisbursements.filter(d => d.status === "completed").map(disb => (
              <div key={disb.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">{disb.member}</p>
                  <p className="text-sm text-muted-foreground">{disb.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold">{disb.amount.toLocaleString()} FCFA</p>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
