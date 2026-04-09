import { Link, useLocation } from "wouter";
import { ReactNode } from "react";
import { BookOpen, FileText, History as HistoryIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-background">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 border-r border-border bg-sidebar text-sidebar-foreground lg:min-h-screen flex flex-col shrink-0">
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-sidebar-border">
          <BookOpen className="h-6 w-6 mr-2 text-sidebar-primary" />
          <span className="font-serif font-bold text-lg tracking-tight">Lumina Grants</span>
        </div>
        <nav className="flex-1 flex flex-col gap-1 p-4">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
              location === "/" 
                ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            )}
            data-testid="link-nav-generate"
          >
            <FileText className="h-4 w-4" />
            Generate Proposal
          </Link>
          <Link
            href="/history"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
              location === "/history" 
                ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            )}
            data-testid="link-nav-history"
          >
            <HistoryIcon className="h-4 w-4" />
            History
          </Link>
        </nav>
        <div className="p-4 mt-auto">
          <div className="rounded-md bg-sidebar-accent/30 p-4 border border-sidebar-border">
            <h4 className="font-medium text-sm text-sidebar-foreground mb-1">Academic License</h4>
            <p className="text-xs text-sidebar-foreground/60 leading-relaxed">
              Your institutional access is active. All proposals are kept confidential.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <div className="flex-1 overflow-auto bg-muted/20">
          <div className="mx-auto w-full max-w-6xl p-6 lg:p-10">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
