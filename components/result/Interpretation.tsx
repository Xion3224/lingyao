import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Coins, Heart, Activity, GraduationCap } from "lucide-react";

interface Props {
  interpretation: {
    career: string;
    wealth: string;
    love: string;
    health: string;
    study: string;
  };
}

const tabs = [
  { value: "career", label: "事业", icon: Briefcase },
  { value: "wealth", label: "财运", icon: Coins },
  { value: "love", label: "感情", icon: Heart },
  { value: "health", label: "健康", icon: Activity },
  { value: "study", label: "学业", icon: GraduationCap },
];

export function Interpretation({ interpretation }: Props) {
  return (
    <Tabs defaultValue="career" className="w-full">
      <TabsList className="grid grid-cols-5 mb-4">
        {tabs.map(({ value, label, icon: Icon }) => (
          <TabsTrigger key={value} value={value} className="text-xs md:text-sm">
            <Icon className="w-4 h-4 mr-1 hidden md:inline" />
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map(({ value }) => (
        <TabsContent key={value} value={value}>
          <Card>
            <CardContent className="pt-4">
              <p className="text-foreground leading-relaxed">
                {interpretation[value as keyof typeof interpretation]}
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}
