'use client';
import { useState } from 'react';

export default function Home() {
  const [violationType, setViolationType] = useState(' zoning');
  const [propertyType, setPropertyType] = useState('residential');
  const [jurisdiction, setJurisdiction] = useState('');
  const [violationDate, setViolationDate] = useState('');
  const [evidenceOfCompliance, setEvidenceOfCompliance] = useState('');
  const [hearingDate, setHearingDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ violationType, propertyType, jurisdiction, violationDate, evidenceOfCompliance, hearingDate }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-green-400">🏛️</span> AI Municipal Code Violation Response
          </h1>
          <p className="text-gray-400">Generate response letters, waiver requests, appeal notices, and hearing prep for code violations</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Violation Type</label>
              <select value={violationType} onChange={(e) => setViolationType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="zoning">Zoning Violation</option>
                <option value="building">Building Code Violation</option>
                <option value="housing">Housing / Health Code</option>
                <option value="fire-safety">Fire Safety Violation</option>
                <option value="property-maintenance">Property Maintenance</option>
                <option value="sign">Sign / Advertising Violation</option>
                <option value="noise">Noise Ordinance Violation</option>
                <option value="environmental">Environmental Violation</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Property Type</label>
              <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
                <option value="mixed-use">Mixed-Use</option>
                <option value="vacant-lot">Vacant Lot</option>
                <option value="agricultural">Agricultural</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Jurisdiction (City/County)</label>
              <input type="text" value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)}
                placeholder="e.g., City of Los Angeles"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Violation Date (from notice)</label>
              <input type="text" value={violationDate} onChange={(e) => setViolationDate(e.target.value)}
                placeholder="e.g., March 15, 2024"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Evidence of Compliance / Mitigation</label>
            <textarea value={evidenceOfCompliance} onChange={(e) => setEvidenceOfCompliance(e.target.value)}
              placeholder="Describe what has been done to correct the violation, evidence of good faith, prior compliance history, circumstances..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Hearing Date (if scheduled)</label>
            <input type="text" value={hearingDate} onChange={(e) => setHearingDate(e.target.value)}
              placeholder="e.g., April 10, 2024 — leave blank if no hearing yet"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-green-600 hover:bg-green-500 disabled:bg-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            {loading ? 'Generating Response Materials...' : 'Generate Code Violation Response'}
          </button>
        </form>

        {error && <div className="mt-6 bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300">{error}</div>}

        {output && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-green-400">Generated Response Materials</h2>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-gray-400 hover:text-white bg-gray-800 px-3 py-1 rounded">Copy</button>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 overflow-x-auto">
              <pre className="whitespace-pre-wrap text-sm font-mono text-gray-200">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
