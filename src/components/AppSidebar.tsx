import { Link, useLocation } from "react-router";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BarChart3, Search, Home, ChevronDown, ChevronRight, Network, Settings2 } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";
import { algorithms } from "@/lib/data";

export function AppSidebar() {
  const location = useLocation();

  const sortingAlgos = algorithms.filter(a => a.category === "sorting");
  const searchingAlgos = algorithms.filter(a => a.category === "searching");
  const graphAlgos = algorithms.filter(a => a.category === "graph");

  // Default open states
  const [isSortingOpen, setIsSortingOpen] = useState(true);
  const [isSearchingOpen, setIsSearchingOpen] = useState(true);
  const [isGraphOpen, setIsGraphOpen] = useState(true);

  return (
    <div className="w-72 border-r border-border bg-sidebar/50 backdrop-blur-xl h-screen flex flex-col sticky top-0 text-sidebar-foreground transition-colors duration-300 z-40">
      <div className="p-6 border-b border-border/50">
        <Link to="/" className="flex items-center gap-3 group">
          <img src="https://harmless-tapir-303.convex.cloud/api/storage/bcd7fca8-acbb-499c-8dac-8531f807a2bf" alt="OA Logo" className="w-8 h-8 rounded-lg shadow-sm group-hover:scale-105 transition-transform duration-300 object-cover" />
          <span className="font-serif font-bold text-lg tracking-tight group-hover:opacity-80 transition-opacity">Open Algorithms</span>
        </Link>
      </div>
      
      <ScrollArea className="flex-1 py-6">
        <div className="px-4 space-y-8">
          
          {/* Sorting Section */}
          <Collapsible open={isSortingOpen} onOpenChange={setIsSortingOpen} className="space-y-2">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between font-serif font-bold text-base hover:bg-sidebar-accent/50 rounded-lg px-3 text-foreground/80 hover:text-foreground">
                <span className="flex items-center gap-3">
                  <BarChart3 className="h-4 w-4 opacity-70" />
                  Sorting
                </span>
                {isSortingOpen ? <ChevronDown className="h-4 w-4 opacity-50" /> : <ChevronRight className="h-4 w-4 opacity-50" /> }
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-1 pl-2 pt-1">
              {sortingAlgos.map((algo) => (
                <Link key={algo.slug} to={`/algorithms/${algo.slug}`}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-9 text-sm font-medium rounded-md pl-9 transition-all duration-200",
                      location.pathname === `/algorithms/${algo.slug}` 
                        ? "bg-primary/10 text-primary font-semibold" 
                        : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    {algo.name}
                  </Button>
                </Link>
              ))}
            </CollapsibleContent>
          </Collapsible>

          {/* Searching Section */}
          <Collapsible open={isSearchingOpen} onOpenChange={setIsSearchingOpen} className="space-y-2">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between font-serif font-bold text-base hover:bg-sidebar-accent/50 rounded-lg px-3 text-foreground/80 hover:text-foreground">
                <span className="flex items-center gap-3">
                  <Search className="h-4 w-4 opacity-70" />
                  Searching
                </span>
                {isSearchingOpen ? <ChevronDown className="h-4 w-4 opacity-50" /> : <ChevronRight className="h-4 w-4 opacity-50" /> }
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-1 pl-2 pt-1">
              {searchingAlgos.map((algo) => (
                <Link key={algo.slug} to={`/algorithms/${algo.slug}`}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-9 text-sm font-medium rounded-md pl-9 transition-all duration-200",
                      location.pathname === `/algorithms/${algo.slug}` 
                        ? "bg-primary/10 text-primary font-semibold" 
                        : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    {algo.name}
                  </Button>
                </Link>
              ))}
            </CollapsibleContent>
          </Collapsible>

          {/* Graph Section */}
          <Collapsible open={isGraphOpen} onOpenChange={setIsGraphOpen} className="space-y-2">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between font-serif font-bold text-base hover:bg-sidebar-accent/50 rounded-lg px-3 text-foreground/80 hover:text-foreground">
                <span className="flex items-center gap-3">
                  <Network className="h-4 w-4 opacity-70" />
                  Graph
                </span>
                {isGraphOpen ? <ChevronDown className="h-4 w-4 opacity-50" /> : <ChevronRight className="h-4 w-4 opacity-50" /> }
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-1 pl-2 pt-1">
              {graphAlgos.map((algo) => (
                <Link key={algo.slug} to={`/algorithms/${algo.slug}`}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-9 text-sm font-medium rounded-md pl-9 transition-all duration-200",
                      location.pathname === `/algorithms/${algo.slug}` 
                        ? "bg-primary/10 text-primary font-semibold" 
                        : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    {algo.name}
                  </Button>
                </Link>
              ))}
            </CollapsibleContent>
          </Collapsible>

        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border/50 bg-sidebar/50 backdrop-blur-sm">
        <Link to="/">
          <Button 
            variant="outline" 
            className="w-full justify-start h-10 text-sm font-medium rounded-lg border-border/50 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-all shadow-sm"
          >
            <Home className="mr-3 h-4 w-4 opacity-70" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}