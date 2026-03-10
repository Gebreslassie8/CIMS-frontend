// src/components/client/ViewFinalDecision.jsx
import React, { useState } from 'react';
import { 
  Search, User, Gavel, Calendar, FileText, CheckCircle2, AlertTriangle, Scale, Download, Loader2 
} from 'lucide-react';

function ViewFinalDecision() {
  const [caseNumberInput, setCaseNumberInput] = useState('');
  const [judgmentDetails, setJudgmentDetails] = useState(null);
  const [searchStatus, setSearchStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  const mockJudgmentData = {
    'SHK-CIV-089/2016': {
      caseNumber: 'SHK-CIV-089/2016 E.C',
      caseTitle: 'Land Ownership Dispute Between Citizens',
      plaintiff: 'Ato Belay Alemu',
      defendant: 'W/ro Kalay Tesfaye',
      judgeName: 'Hon. Judge Tadesse Mengistu',
      judgmentDate: '27 Meskerem 2017 E.C (07 October 2024)',
      outcome: 'In Favor of the Plaintiff',
      description: `The Court, having reviewed all documentary evidence, witness testimonies, and legal arguments from both parties, finds that the defendant failed to prove legal ownership of the disputed land. The plaintiff has provided valid title deed and consistent testimony.

Therefore, the Court rules in favor of the plaintiff and orders the defendant to:
• Vacate the land within 30 days
• Pay compensation of ETB 450,000
• Bear all court costs

This is a final and binding decision.`,
      status: 'Final Decision Issued'
    },
    'SHK-CRIM-045/2015': {
      caseNumber: 'SHK-CRIM-045/2015 E.C',
      caseTitle: 'Theft Case',
      plaintiff: 'Public Prosecutor',
      defendant: 'Ato Kebede Worku',
      judgeName: 'Hon. Judge Alemayehu Dessie',
      judgmentDate: '15 Tikimt 2017 E.C (25 October 2024)',
      outcome: 'Guilty - 3 Years Imprisonment',
      description: `The defendant was found guilty of theft under Article 668 of the Ethiopian Criminal Code. Evidence including CCTV footage and witness statements confirmed the act.

Sentence: 3 years imprisonment with hard labor. The stolen property has been returned to the owner.`,
      status: 'Final Judgment Delivered'
    }
  };

  const handleSearchJudgment = async (e) => {
    e.preventDefault();
    if (!caseNumberInput.trim()) return;

    setSearchStatus('loading');
    setJudgmentDetails(null);

    await new Promise(r => setTimeout(r, 1200)); // simulate API

    const found = mockJudgmentData[caseNumberInput.trim().toUpperCase()];
    setJudgmentDetails(found || null);
    setSearchStatus(found ? 'success' : 'error');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <main className="max-w-5xl mx-auto p-6">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-800 via-blue-600 to-indigo-900 text-white p-12 text-center">
            <h2 className="text-4xl font-bold">View Final Court Decision</h2>
            <p className="text-xl mt-3 opacity-90">Enter your case number to view the official judgment</p>
          </div>

          <div className="p-10">
            <form onSubmit={handleSearchJudgment} className="max-w-2xl mx-auto mb-12">
              <div className="flex flex-col md:flex-row gap-6">
                <input
                  type="text"
                  value={caseNumberInput}
                  onChange={(e) => setCaseNumberInput(e.target.value.toUpperCase())}
                  placeholder="e.g. SHK-CIV-089/2016"
                  className="flex-1 px-6 py-5 text-lg border-4 border-gray-300 rounded-2xl focus:border-blue-600 focus:outline-none transition"
                  required
                />
                <button
                  type="submit"
                  disabled={searchStatus === 'loading'}
                  className="bg-blue-700 hover:bg-blue-800 disabled:opacity-70 text-white font-bold px-12 py-5 rounded-2xl flex items-center gap-3 text-lg transition shadow-xl"
                >
                  {searchStatus === 'loading' ? <Loader2 className="animate-spin" size={28} /> : <Search size={28} />}
                  {searchStatus === 'loading' ? 'Searching...' : 'Search Judgment'}
                </button>
              </div>
            </form>

            {/* Success Result */}
            {searchStatus === 'success' && judgmentDetails && (
              <div className="border-8 border-yellow-500 rounded-3xl overflow-hidden shadow-2xl">
                <div className="bg-yellow-500 text-blue-900 py-5 text-center">
                  <h3 className="text-3xl font-black">OFFICIAL COURT JUDGMENT</h3>
                </div>
                <div className="p-12 bg-gray-50">
                  {/* Case Info Grid */}
                  <div className="text-center mb-10">
                    <h3 className="text-3xl font-bold text-blue-900">{judgmentDetails.caseNumber}</h3>
                    <p className="text-xl text-gray-700 mt-2">{judgmentDetails.caseTitle}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {['Plaintiff', 'Defendant', 'Presiding Judge', 'Judgment Date'].map((label, i) => (
                      <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border">
                        <p className="text-gray-600 font-medium">{label}</p>
                        <p className="text-xl font-bold text-gray-800 mt-2">
                          {label === 'Plaintiff' && judgmentDetails.plaintiff}
                          {label === 'Defendant' && judgmentDetails.defendant}
                          {label === 'Presiding Judge' && judgmentDetails.judgeName}
                          {label === 'Judgment Date' && judgmentDetails.judgmentDate}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Verdict Badge */}
                  <div className="text-center mb-12">
                    <div className={`inline-flex items-center gap-6 px-16 py-8 rounded-full text-3xl font-black ${
                      judgmentDetails.outcome.includes('Plaintiff') || judgmentDetails.outcome.includes('favor')
                        ? 'bg-green-100 text-green-800 border-8 border-green-400'
                        : 'bg-red-100 text-red-800 border-8 border-red-400'
                    }`}>
                      <Gavel size={56} />
                      {judgmentDetails.outcome}
                    </div>
                  </div>

                  {/* Full Judgment */}
                  <div className="bg-white p-12 rounded-3xl border-4 border-dashed border-gray-400">
                    <h4 className="text-2xl font-bold text-center mb-8">Full Judgment Text</h4>
                    <p className="text-lg text-gray-700 leading-relaxed text-justify whitespace-pre-line">
                      {judgmentDetails.description}
                    </p>
                  </div>

                  <div className="text-center mt-12">
                    <button className="bg-blue-800 hover:bg-blue-900 text-white font-black text-xl py-6 px-16 rounded-2xl inline-flex items-center gap-4 shadow-2xl transition">
                      <Download size={36} />
                      Download Certified PDF Copy
                    </button>
                    <p className="text-gray-600 mt-4 text-lg">
                      This is an official electronic judgment • Certified hard copy available at court registry
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Error */}
            {searchStatus === 'error' && (
              <div className="text-center py-20">
                <AlertTriangle size={100} className="mx-auto text-red-600 mb-6" />
                <h3 className="text-3xl font-bold text-gray-800">Judgment Not Found</h3>
                <p className="text-xl text-gray-600 mt-4">
                  No decision found for case <strong className="text-blue-700">{caseNumberInput}</strong>
                </p>
                <p className="text-gray-500 mt-3">Please verify the case number and try again.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default ViewFinalDecision;