import { useState } from 'react';
import { X, Palette, Sparkles } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function PremiumModal({ isOpen, onClose, theme, onUnlock }) {
  const [isPaying, setIsPaying] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const { createSession } = usePaymentContext();

  if (!isOpen || !theme) return null;

  const handlePurchase = async () => {
    try {
      setIsPaying(true);
      setPaymentStatus(null);
      
      await createSession('$2.99');
      
      // Simulate successful payment
      setTimeout(() => {
        onUnlock(theme.id);
        setPaymentStatus('success');
        setIsPaying(false);
        
        // Close modal after success
        setTimeout(() => {
          onClose();
          setPaymentStatus(null);
        }, 1500);
      }, 2000);
      
    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentStatus('error');
      setIsPaying(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface border border-surface rounded-lg max-w-md w-full animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-surface">
          <h2 className="text-xl font-semibold text-text-primary">Premium Theme</h2>
          <button
            onClick={onClose}
            className="p-1 text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Theme Preview */}
          <div className="text-center">
            <div className="flex justify-center gap-2 mb-4">
              <div 
                className="w-8 h-8 rounded-full"
                style={{ backgroundColor: `hsl(${theme.colors.accent})` }}
              />
              <div 
                className="w-8 h-8 rounded-full"
                style={{ backgroundColor: `hsl(${theme.colors.surface})` }}
              />
              <div 
                className="w-8 h-8 rounded-full"
                style={{ backgroundColor: `hsl(${theme.colors.background})` }}
              />
            </div>
            <h3 className="text-lg font-medium text-text-primary">{theme.name}</h3>
            <p className="text-text-secondary">Premium Color Theme</p>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Palette className="w-5 h-5 text-accent" />
              <span className="text-text-primary">Carefully crafted color palette</span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="text-text-primary">Optimized for readability</span>
            </div>
          </div>

          {/* Price */}
          <div className="text-center py-4 bg-background rounded-lg">
            <span className="text-2xl font-bold text-text-primary">$2.99</span>
            <p className="text-text-secondary">One-time purchase</p>
          </div>

          {/* Payment Status */}
          {paymentStatus === 'success' && (
            <div className="text-center text-green-500 font-medium">
              ✓ Payment successful! Theme unlocked.
            </div>
          )}

          {paymentStatus === 'error' && (
            <div className="text-center text-red-500 font-medium">
              Payment failed. Please try again.
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3">
            <div className="flex justify-center">
              <ConnectButton />
            </div>
            
            <button
              onClick={handlePurchase}
              disabled={isPaying}
              className="w-full py-3 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {isPaying ? 'Processing Payment...' : 'Purchase Theme'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}