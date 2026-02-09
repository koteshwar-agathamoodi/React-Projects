import React from 'react';
import { useNavigate } from 'react-router-dom';

// Home: hero with description and CTA buttons
export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold mb-4">Flag Identification Competitions</h1>
      <p className="max-w-2xl mx-auto text-gray-600 mb-6">
        Practice recognizing national flags in timed competitions. Create your own competition or join existing ones. All data persists in your browser.
      </p>
      <div className="flex justify-center space-x-4">
        <button onClick={() => navigate('/dashboard')} className="px-4 py-2 bg-blue-600 text-white rounded">Join Competition</button>
        <button onClick={() => navigate('/dashboard?create=1')} className="px-4 py-2 bg-green-600 text-white rounded">Create Competition</button>
      </div>
    </div>
  );
}
