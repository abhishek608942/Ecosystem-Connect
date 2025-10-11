import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Send, Newspaper, Settings, Users } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  // This page would typically be protected by authentication
  // For now, it's a public placeholder

  const dashboardSections = [
    {
      title: "My Connections",
      description: "Manage your connection requests and existing contacts.",
      icon: Users,
      href: "/dashboard/connections",
      cta: "View Connections",
    },
    {
      title: "My Posts",
      description: "Create and manage your posts on the platform.",
      icon: Newspaper,
      href: "/dashboard/posts",
      cta: "Manage Posts",
    },
    {
      title: "Messages",
      description: "View and respond to your messages.",
      icon: Send,
      href: "/dashboard/messages",
      cta: "Open Messages",
    },
    {
      title: "Profile Settings",
      description: "Update your profile information and preferences.",
      icon: Settings,
      href: "/dashboard/settings",
      cta: "Edit Profile",
    },
  ];

  return (
    <div className="flex flex-col space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl flex items-center gap-2">
            <LayoutDashboard className="h-8 w-8" />
            User Dashboard
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Manage your profile, connections, and activity on Ecosystem Connect.
          </p>
        </div>
        <Button variant="outline" className="shadow-sm flex items-center">
          <Settings className="mr-2 h-4 w-4" /> Account Settings
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {dashboardSections.map((section) => (
          <Card key={section.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <CardHeader className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                  <section.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{section.title}</CardTitle>
              </div>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full sm:w-auto">
                <Link href={section.href}>{section.cta}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
          <CardDescription>Your activity at a glance.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center">
            <p className="text-3xl font-bold text-primary">12</p>
            <p className="text-sm text-muted-foreground">Connections</p>
          </div>
          <div className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center">
            <p className="text-3xl font-bold text-primary">5</p>
            <p className="text-sm text-muted-foreground">Active Posts</p>
          </div>
          <div className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center">
            <p className="text-3xl font-bold text-primary">3</p>
            <p className="text-sm text-muted-foreground">Unread Messages</p>
          </div>
          <div className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center">
            <p className="text-3xl font-bold text-accent">75%</p>
            <p className="text-sm text-muted-foreground">Profile Complete</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
