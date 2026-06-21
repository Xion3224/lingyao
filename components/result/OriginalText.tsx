import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Props {
  hexagramText: string;
  tuanZhuan: string;
  xiangZhuan: string;
  yaoTexts: string[];
  changingLines?: number[];
}

export function OriginalText({
  hexagramText,
  tuanZhuan,
  xiangZhuan,
  yaoTexts,
  changingLines,
}: Props) {
  return (
    <Accordion defaultValue={["guaci"]} className="w-full">
      <AccordionItem value="guaci">
        <AccordionTrigger className="font-heading">卦辞</AccordionTrigger>
        <AccordionContent>
          <p className="text-foreground leading-relaxed">{hexagramText}</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="tuan">
        <AccordionTrigger className="font-heading">彖传</AccordionTrigger>
        <AccordionContent>
          <ScrollArea className="max-h-48">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {tuanZhuan}
            </p>
          </ScrollArea>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="xiang">
        <AccordionTrigger className="font-heading">象传</AccordionTrigger>
        <AccordionContent>
          <p className="text-foreground leading-relaxed">{xiangZhuan}</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="yao">
        <AccordionTrigger className="font-heading">六爻爻辞</AccordionTrigger>
        <AccordionContent>
          <div className="space-y-2">
            {yaoTexts.map((text, i) => {
              const isChanging = changingLines?.includes(i);
              return (
                <div
                  key={i}
                  className={`p-2 rounded text-sm leading-relaxed ${
                    isChanging
                      ? "bg-vermillion/10 border border-vermillion/30 text-vermillion"
                      : "bg-muted/50"
                  }`}
                >
                  {isChanging && (
                    <span className="text-xs font-bold mr-1">⚡动爻 </span>
                  )}
                  {text}
                </div>
              );
            })}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
