import React, { useState } from 'react';
import CampaignFormPanel from '../components/CampaignFormPanel';
import PredictionDashboard from '../components/PredictionDashboard';
import InsightsPanel from '../components/InsightsPanel';
import { mockPredictionService } from '../services/mockPredictionService';
import { toast } from 'react-toastify';

export default function InboxPredictor() {
  const [formData, setFormData] = useState({
    fromName: '',
    fromDomain: '',
    subject: '',
    content: ''
  });

  const [loading, setLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState(null);
  const [history, setHistory] = useState([]);

  const handleRunPrediction = async () => {
    if (!formData.subject && !formData.content) {
      toast.error('Subject or Content are required to run a test.');
      return;
    }

    setLoading(true);
    
    try {
      const result = await mockPredictionService.runPrediction(formData);
      setCurrentResult(result);
      setHistory(prev => [result, ...prev]);
      toast.success('Deliverability test completed successfully!');
    } catch (error) {
      toast.error('Failed to run prediction.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistory = (historyItem) => {
    setCurrentResult(historyItem);
  };

  const handleApplyFix = (actionType) => {
    if (actionType === 'FIX_SUBJECT') {
      setFormData(prev => ({ ...prev, subject: (prev.subject || 'Special Offer') + ' - Handpicked for You' }));
      toast.success('AI Optimized Subject Line');
    } else if (actionType === 'FIX_CONTENT') {
      setFormData(prev => ({ ...prev, content: 'We are thrilled to share our latest updates. Enjoy this exclusive content tailored just for you, completely optimized for deliverability and engagement.' }));
      toast.success('AI Rewrote Email Content');
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: 'calc(100vh - 65px)' }}>
      <CampaignFormPanel 
        formData={formData}
        setFormData={setFormData}
        onRunPrediction={handleRunPrediction}
        loading={loading}
      />
      
      <PredictionDashboard 
        result={currentResult}
        loading={loading}
      />
      
      <InsightsPanel 
        result={currentResult}
        history={history}
        onSelectHistory={handleSelectHistory}
        onApplyFix={handleApplyFix}
      />
    </div>
  );
}
