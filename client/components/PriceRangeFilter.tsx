import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Filter } from "lucide-react";

interface PriceRangeFilterProps {
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  className?: string;
  showQuickFilters?: boolean;
  maxPrice?: number;
}

const quickFilters = [
  { label: "Under $50", range: [0, 50] as [number, number] },
  { label: "$50-$200", range: [50, 200] as [number, number] },
  { label: "$200-$500", range: [200, 500] as [number, number] },
  { label: "$500+", range: [500, 1000] as [number, number] },
];

export default function PriceRangeFilter({
  priceRange,
  onPriceRangeChange,
  className = "",
  showQuickFilters = true,
  maxPrice = 1000
}: PriceRangeFilterProps) {
  const [tempRange, setTempRange] = useState(priceRange);

  const handleSliderChange = (value: number[]) => {
    const newRange: [number, number] = [value[0], value[1]];
    setTempRange(newRange);
    onPriceRangeChange(newRange);
  };

  const handleInputChange = (index: 0 | 1, value: string) => {
    const numValue = Number(value) || 0;
    const newRange: [number, number] = [...tempRange];
    
    if (index === 0) {
      newRange[0] = Math.max(0, Math.min(numValue, tempRange[1] - 10));
    } else {
      newRange[1] = Math.min(maxPrice, Math.max(numValue, tempRange[0] + 10));
    }
    
    setTempRange(newRange);
    onPriceRangeChange(newRange);
  };

  const handleQuickFilter = (range: [number, number]) => {
    setTempRange(range);
    onPriceRangeChange(range);
  };

  const isActiveRange = (range: [number, number]) => {
    return priceRange[0] === range[0] && priceRange[1] === range[1];
  };

  return (
    <Card className={`border-primary/20 bg-primary/5 ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="w-5 h-5 text-primary" />
          <Label className="text-lg font-semibold">Price Range</Label>
        </div>

        <div className="space-y-4">
          {/* Slider */}
          <div className="px-2">
            <Slider
              value={[tempRange[0], tempRange[1]]}
              onValueChange={handleSliderChange}
              max={maxPrice}
              step={10}
              className="mb-3"
            />
            
            {/* Current Range Display */}
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">Min:</span>
                <Badge variant="outline" className="text-primary border-primary/50">
                  ${tempRange[0]}
                </Badge>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">Max:</span>
                <Badge variant="outline" className="text-primary border-primary/50">
                  ${tempRange[1]}
                </Badge>
              </div>
            </div>
          </div>

          {/* Manual Input */}
          <div className="flex gap-2">
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Min Price</Label>
              <Input
                type="number"
                placeholder="Min"
                value={tempRange[0]}
                onChange={(e) => handleInputChange(0, e.target.value)}
                className="text-sm h-9 mt-1"
                min={0}
                max={tempRange[1] - 10}
              />
            </div>
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Max Price</Label>
              <Input
                type="number"
                placeholder="Max"
                value={tempRange[1]}
                onChange={(e) => handleInputChange(1, e.target.value)}
                className="text-sm h-9 mt-1"
                min={tempRange[0] + 10}
                max={maxPrice}
              />
            </div>
          </div>

          {/* Quick Filters */}
          {showQuickFilters && (
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">Quick Filters</Label>
              <div className="grid grid-cols-2 gap-2">
                {quickFilters.map((filter) => (
                  <Button
                    key={filter.label}
                    variant={isActiveRange(filter.range) ? "default" : "outline"}
                    size="sm"
                    className="text-xs h-8 transition-all duration-200 hover:scale-105"
                    onClick={() => handleQuickFilter(filter.range)}
                  >
                    <Filter className="w-3 h-3 mr-1" />
                    {filter.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Reset Button */}
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-muted-foreground"
            onClick={() => handleQuickFilter([0, maxPrice])}
          >
            Reset Price Filter
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
