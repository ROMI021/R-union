import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, Shield, FileText } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();

  if (isAuthenticated && user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Bienvenue, {user.name}</h1>
            <p className="text-lg text-muted-foreground">Tableau de bord RÉUNION - Gestion des Tontines</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Membres Actifs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">45</div>
                <p className="text-xs text-muted-foreground mt-1">+2 cette semaine</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  Cotisations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">2,450,000 FCFA</div>
                <p className="text-xs text-muted-foreground mt-1">Collecté ce mois</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Aides Versées
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">8</div>
                <p className="text-xs text-muted-foreground mt-1">Ce mois</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4 text-secondary" />
                  Demandes en Attente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">3</div>
                <p className="text-xs text-muted-foreground mt-1">À vérifier</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Actions Rapides</CardTitle>
                <CardDescription>Accédez aux fonctionnalités principales</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <Button onClick={() => setLocation("/members")} variant="outline" className="h-auto flex-col gap-2 py-4">
                  <Users className="w-5 h-5" />
                  <span>Gestion des Membres</span>
                </Button>
                <Button onClick={() => setLocation("/contributions")} variant="outline" className="h-auto flex-col gap-2 py-4">
                  <TrendingUp className="w-5 h-5" />
                  <span>Cotisations</span>
                </Button>
                <Button onClick={() => setLocation("/aids")} variant="outline" className="h-auto flex-col gap-2 py-4">
                  <Shield className="w-5 h-5" />
                  <span>Demandes d'Aide</span>
                </Button>
                <Button onClick={() => setLocation("/disbursements")} variant="outline" className="h-auto flex-col gap-2 py-4">
                  <FileText className="w-5 h-5" />
                  <span>Décaissements</span>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Profil</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Nom</p>
                  <p className="font-medium">{user.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-sm">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rôle</p>
                  <p className="font-medium capitalize">{user.role}</p>
                </div>
                <Button onClick={logout} variant="destructive" className="w-full">
                  Déconnexion
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div>
            <h1 className="text-5xl font-bold text-foreground mb-4">RÉUNION</h1>
            <p className="text-2xl text-primary font-semibold mb-2">Protéger notre héritage, sécuriser notre avenir</p>
            <p className="text-lg text-muted-foreground">
              Application de gestion des tontines et associations d'entraide communautaire
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
            <Card className="border-primary/20 hover:border-primary/50 transition-colors">
              <CardHeader>
                <Users className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Gestion des Membres</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Suivi complet des profils, statuts et historique des membres
                </p>
              </CardContent>
            </Card>

            <Card className="border-secondary/20 hover:border-secondary/50 transition-colors">
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-secondary mb-2" />
                <CardTitle>Cotisations & Épargne</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Suivi des cotisations par caisse avec alertes de retard
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 hover:border-primary/50 transition-colors">
              <CardHeader>
                <Shield className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Aides Sociales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Workflow sécurisé avec double signature et traçabilité complète
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Button
              onClick={() => window.location.href = getLoginUrl()}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Se connecter avec Manus
            </Button>
            <p className="text-sm text-muted-foreground">
              Accédez à votre espace sécurisé pour gérer votre tontine
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
