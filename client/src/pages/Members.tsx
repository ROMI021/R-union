import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus, Search, Edit2, Trash2, Eye } from "lucide-react";

const mockMembers = [
  { id: 1, name: "Jean Dupont", status: "active", joinDate: "2023-01-15", nkap: 85, role: "Président" },
  { id: 2, name: "Marie Tagne", status: "active", joinDate: "2023-02-20", nkap: 72, role: "Trésorier" },
  { id: 3, name: "Paul Nkomo", status: "active", joinDate: "2023-03-10", nkap: 65, role: "Membre" },
  { id: 4, name: "Sophie Kamga", status: "suspended", joinDate: "2023-04-05", nkap: 40, role: "Membre" },
  { id: 5, name: "Luc Fotso", status: "active", joinDate: "2023-05-12", nkap: 78, role: "Secrétaire" },
];

export default function MembersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredMembers = mockMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || member.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500">Actif</Badge>;
      case "suspended":
        return <Badge className="bg-yellow-500">Suspendu</Badge>;
      case "removed":
        return <Badge className="bg-red-500">Rayé</Badge>;
      default:
        return <Badge>Inconnu</Badge>;
    }
  };

  const getNkapColor = (nkap: number) => {
    if (nkap >= 80) return "text-green-600";
    if (nkap >= 60) return "text-blue-600";
    if (nkap >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des Membres</h1>
          <p className="text-muted-foreground mt-1">Gérez les profils et statuts des membres</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un Membre
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Ajouter un Nouveau Membre</DialogTitle>
              <DialogDescription>Remplissez les informations du nouveau membre</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nom Complet</Label>
                  <Input id="name" placeholder="Jean Dupont" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="jean@example.com" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" placeholder="+237 6XX XXX XXX" />
                </div>
                <div>
                  <Label htmlFor="cni">Numéro CNI</Label>
                  <Input id="cni" placeholder="XX XXXXX XXXXX XX" />
                </div>
              </div>
              <div>
                <Label htmlFor="address">Adresse/Quartier</Label>
                <Input id="address" placeholder="Yaoundé, Quartier..." />
              </div>
              <div>
                <Label htmlFor="sponsor">Parrain</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un parrain" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockMembers.map(member => (
                      <SelectItem key={member.id} value={member.id.toString()}>
                        {member.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
                <Button className="bg-primary">Créer le Membre</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtres et Recherche</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par nom..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="active">Actif</SelectItem>
              <SelectItem value="suspended">Suspendu</SelectItem>
              <SelectItem value="removed">Rayé</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Liste des Membres ({filteredMembers.length})</CardTitle>
          <CardDescription>Cliquez sur un membre pour voir les détails</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="pb-3 font-semibold">Nom</th>
                  <th className="pb-3 font-semibold">Statut</th>
                  <th className="pb-3 font-semibold">Adhésion</th>
                  <th className="pb-3 font-semibold">Indice Nkap</th>
                  <th className="pb-3 font-semibold">Rôle</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredMembers.map(member => (
                  <tr key={member.id} className="hover:bg-muted/50 transition-colors">
                    <td className="py-3 font-medium">{member.name}</td>
                    <td className="py-3">{getStatusBadge(member.status)}</td>
                    <td className="py-3 text-muted-foreground">{member.joinDate}</td>
                    <td className="py-3">
                      <span className={`font-semibold ${getNkapColor(member.nkap)}`}>
                        {member.nkap}/100
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground">{member.role}</td>
                    <td className="py-3 text-right flex gap-2 justify-end">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
