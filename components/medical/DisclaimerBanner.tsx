import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-ivory-100 border-t border-b border-ivory-200 py-6 text-xs text-charcoal-800">
      <div className="container mx-auto px-4 flex items-start space-x-3">
        <ShieldAlert className="w-5 h-5 text-forest-900 shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <p className="font-bold text-forest-900 uppercase tracking-wider">Medical Disclaimer</p>
          <p>
            The content on suulanta.com is provided solely for educational and informational purposes regarding traditional Ayurvedic principles and Panchakarma supportive care. Information on this website is not intended to diagnose, treat, cure, or prevent any disease, nor does it replace professional medical advice from a registered healthcare practitioner.
          </p>
          <p>
            Therapies, herbal formulations, and dietary adjustments must be administered under direct individual assessment by a qualified Ayurvedic doctor (Vaidya). Do not discontinue or alter any prescribed modern medical treatments without consulting your attending primary physician.
          </p>
        </div>
      </div>
    </div>
  );
};