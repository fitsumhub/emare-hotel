import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';
import ChapaService from '@/lib/chapaService';

export const ChapaTest: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleTestPayment = async () => {
    setIsLoading(true);
    
    try {
      // Load Chapa script
      await ChapaService.loadChapaScript();
      
      // Initialize test payment
      await ChapaService.initializePayment({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        phoneNumber: '0912345678',
        amount: 100,
        currency: 'ETB'
      });
    } catch (error) {
      console.error('Test payment failed:', error);
      alert('Test payment failed: ' + error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Chapa Payment Test
        </CardTitle>
        <CardDescription>
          Test the Chapa payment integration
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Button 
          onClick={handleTestPayment}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? 'Loading...' : 'Test Payment (100 ETB)'}
        </Button>
        
        <p className="text-sm text-gray-600 mt-4">
          This will open the Chapa payment modal for testing.
        </p>
      </CardContent>
    </Card>
  );
};

export default ChapaTest;
