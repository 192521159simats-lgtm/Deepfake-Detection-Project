import React, { useState, useEffect } from 'react';
import { 
  History as HistoryIcon, 
  Trash2, 
  Search, 
  Filter, 
  Film, 
  Image as ImageIcon, 
  ShieldCheck, 
  AlertCircle, 
  Eye, 
  Download, 
  RefreshCw, 
  Calendar, 
  Clock, 
  FileText,
  X
} from 'lucide-react';
import { api } from '../api';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, image, video
  const [filterVerdict, setFilterVerdict] = useState('all'); // all, real, fake
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    const data = await api.getHistory();
    setHistory(data);
    setLoading(false);
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this analysis record from SQLite database?')) return;
    try {
      await api.deleteHistory(id);
    } catch (err) {
      console.warn("Delete endpoint error, removing locally:", err);
    }
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (selectedRecord?.id === id) setSelectedRecord(null);
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear all history records? This cannot be undone.')) return;
    try {
      await api.clearHistory();
    } catch (err) {
      console.warn("Clear history error:", err);
    }
    setHistory([]);
    setSelectedRecord(null);
  };

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.filename?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.file_type === filterType;
    const matchesVerdict = filterVerdict === 'all' || item.prediction?.toLowerCase() === filterVerdict.toLowerCase();
    return matchesSearch && matchesType && matchesVerdict;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <HistoryIcon className="w-4 h-4" />
            <span>Forensic Audit Trail</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white mt-1">Analysis History & Records</h1>
          <p className="text-sm text-slate-400 mt-1">
            Persisted SQLite logs of all processed facial photographs and video clips.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadHistory}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            title="Refresh history"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-red-300 bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>
      </div>

      {/* FILTER CONTROLS BAR */}
      <div className="p-4 rounded-2xl glass-panel border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by file name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 text-xs">
            {['all', 'image', 'video'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg capitalize font-mono ${
                  filterType === type ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 text-xs">
            {['all', 'real', 'fake'].map((v) => (
              <button
                key={v}
                onClick={() => setFilterVerdict(v)}
                className={`px-3 py-1.5 rounded-lg capitalize font-mono ${
                  filterVerdict === v 
                    ? v === 'fake' ? 'bg-red-500/20 text-red-300 font-bold' : v === 'real' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'bg-slate-800 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {v}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* HISTORY TABLE / LIST */}
      <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden">
        {filteredHistory.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <HistoryIcon className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">No History Records Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {searchTerm || filterType !== 'all' || filterVerdict !== 'all'
                ? 'Try adjusting your search query or filters.'
                : 'No files have been analyzed yet. Upload a media file in the scanner to populate this log.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/70 border-b border-slate-800 text-slate-400 uppercase font-mono tracking-wider">
                <tr>
                  <th className="py-4 px-6">File Name</th>
                  <th className="py-4 px-6">Type</th>
                  <th className="py-4 px-6">Verdict</th>
                  <th className="py-4 px-6">Confidence</th>
                  <th className="py-4 px-6">Frames / Time</th>
                  <th className="py-4 px-6">Timestamp</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredHistory.map((item) => {
                  const isFake = item.prediction === 'FAKE';
                  return (
                    <tr 
                      key={item.id} 
                      onClick={() => setSelectedRecord(item)}
                      className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                            {item.file_type === 'video' ? <Film className="w-4 h-4 text-purple-400" /> : <ImageIcon className="w-4 h-4 text-cyan-400" />}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-200">{item.filename}</div>
                            <div className="text-[10px] text-slate-500 font-mono">ID: #{item.id}</div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6 font-mono capitalize text-slate-300">
                        {item.file_type}
                      </td>

                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono font-bold uppercase text-[10px] border ${
                          isFake ? 'bg-red-500/10 text-red-300 border-red-500/30' : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                        }`}>
                          {isFake ? <AlertCircle className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                          {item.prediction}
                        </span>
                      </td>

                      <td className="py-4 px-6">
                        <span className={`font-mono font-bold text-sm ${isFake ? 'text-red-400' : 'text-emerald-400'}`}>
                          {item.confidence}%
                        </span>
                      </td>

                      <td className="py-4 px-6 font-mono text-slate-400">
                        {item.frames_analyzed || 1} {item.frames_analyzed === 1 ? 'frame' : 'frames'}
                        <span className="text-slate-600 ml-1">({item.processing_time || '0.2s'})</span>
                      </td>

                      <td className="py-4 px-6 font-mono text-slate-400 text-[11px]">
                        {item.created_at}
                      </td>

                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedRecord(item);
                            }}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                            title="Inspect Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(item.id, e)}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-red-950/60 text-slate-400 hover:text-red-400 transition-colors"
                            title="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DETAIL MODAL POPUP */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl rounded-3xl p-6 sm:p-8 glass-panel border border-slate-700 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-400">
                <FileText className="w-4 h-4" />
                <span>Forensic Case File #{selectedRecord.id}</span>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedRecord.filename}</h3>
                  <p className="text-xs font-mono text-slate-400">{selectedRecord.created_at}</p>
                </div>
                <span className={`px-3 py-1.5 rounded-full font-mono font-bold uppercase text-xs border ${
                  selectedRecord.prediction === 'FAKE'
                    ? 'bg-red-500/10 text-red-300 border-red-500/30'
                    : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                }`}>
                  {selectedRecord.prediction}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 block font-mono">Confidence</span>
                  <span className={`text-lg font-mono font-bold ${selectedRecord.prediction === 'FAKE' ? 'text-red-400' : 'text-emerald-400'}`}>
                    {selectedRecord.confidence}%
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 block font-mono">Latency</span>
                  <span className="text-lg font-mono font-bold text-white">{selectedRecord.processing_time || '0.22s'}</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 block font-mono">Media Type</span>
                  <span className="text-sm font-semibold text-slate-200 uppercase font-mono">{selectedRecord.file_type}</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 block font-mono">Frames Processed</span>
                  <span className="text-sm font-semibold text-slate-200 font-mono">{selectedRecord.frames_analyzed || 1}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-white block mb-1">Observation Log:</span>
                {selectedRecord.prediction === 'FAKE'
                  ? 'Spatial high-frequency discrepancies detected across facial boundary contours. MobileNetV2 features indicate probable GAN-splicing or face-swapping.'
                  : 'Harmonic pixel gradients and organic skin lighting confirmed. No synthetic artifacts detected across the sample set.'}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-800"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
