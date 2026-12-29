import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ComingSoon({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Card className="border-dashed bg-card/60">
      <CardContent className="flex flex-col items-start gap-3 py-8">
        <Badge variant="secondary">To be announced</Badge>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="max-w-2xl text-muted-foreground">
          {children ?? "Details will be published here as soon as they are confirmed by the organising committee."}
        </p>
      </CardContent>
    </Card>
  );
}
