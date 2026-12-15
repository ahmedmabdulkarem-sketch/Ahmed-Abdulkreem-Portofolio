import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

export function ThemeShowcase() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto flex flex-col gap-12">
      <div className="text-center">
        <h2 className="text-4xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400 mb-4">
          Deep Tech Design System
        </h2>
        <p className="text-zinc-400">
          Showcasing the Electric Indigo and Vivid Purple theme configuration.
        </p>
      </div>

      <Card className="border-indigo-500/20 bg-zinc-950 shadow-2xl">
        <CardHeader>
          <CardTitle>Theme Components</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium text-zinc-100">Primary Actions</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Electric Indigo Button</Button>
              <Button variant="secondary">Vivid Purple Button</Button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium text-zinc-100">AI Badges & Chips</h3>
            <div className="flex flex-wrap gap-4">
              <Badge variant="expert">AI Agent Architecture</Badge>
              <Badge variant="advanced">Prompt Engineering</Badge>
              <Badge variant="secondary">Machine Learning</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
