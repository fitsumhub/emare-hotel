import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { MapPin, Utensils, Home, Info } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface LocationSelectionProps {
  onLocationSelect: (location: {
    type: 'table' | 'room';
    number: string;
    deliveryFee: number;
  }) => void;
  onCancel: () => void;
}

export const LocationSelection: React.FC<LocationSelectionProps> = ({
  onLocationSelect,
  onCancel
}) => {
  const [locationType, setLocationType] = useState<'table' | 'room'>('table');
  const [locationNumber, setLocationNumber] = useState('');

  const handleConfirm = () => {
    if (!locationNumber.trim()) return;
    
    onLocationSelect({
      type: locationType,
      number: locationNumber.trim(),
      deliveryFee: locationType === 'room' ? 5 : 0
    });
  };

  const deliveryFee = locationType === 'room' ? 5 : 0;

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center gap-2 justify-center">
          <MapPin className="h-5 w-5" />
          Select Location
        </CardTitle>
        <CardDescription>
          Choose your dining location to complete your order
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <RadioGroup 
          value={locationType} 
          onValueChange={(value) => setLocationType(value as 'table' | 'room')}
          className="grid grid-cols-2 gap-4"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="table" id="table" />
            <Label 
              htmlFor="table" 
              className="flex items-center gap-2 cursor-pointer p-3 border rounded-lg flex-1 hover:bg-accent/50"
            >
              <Utensils className="h-4 w-4" />
              <div>
                <div className="font-medium">Table</div>
                <div className="text-xs text-muted-foreground">Dine in</div>
              </div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="room" id="room" />
            <Label 
              htmlFor="room" 
              className="flex items-center gap-2 cursor-pointer p-3 border rounded-lg flex-1 hover:bg-accent/50"
            >
              <Home className="h-4 w-4" />
              <div>
                <div className="font-medium">Room</div>
                <div className="text-xs text-muted-foreground">+5 ETB delivery</div>
              </div>
            </Label>
          </div>
        </RadioGroup>

        <div className="space-y-2">
          <Label htmlFor="location-number">
            {locationType === 'table' ? 'Table Number' : 'Room Number'}
          </Label>
          <Input
            id="location-number"
            placeholder={`Enter ${locationType} number`}
            value={locationNumber}
            onChange={(e) => setLocationNumber(e.target.value)}
            className="text-center font-mono text-lg"
          />
        </div>

        {deliveryFee > 0 && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Room delivery fee: <strong>{deliveryFee} ETB</strong> will be added to your total.
            </AlertDescription>
          </Alert>
        )}

        <div className="flex gap-3">
          <Button 
            variant="outline" 
            onClick={onCancel}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={!locationNumber.trim()}
            className="flex-1"
          >
            Confirm Location
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};