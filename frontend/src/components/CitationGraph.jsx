import React, { useEffect, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { papersAPI } from '../services/api';

export default function CitationGraph({ arxivId, onClose }) {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [selectedPaper, setSelectedPaper] = useState(null);

  useEffect(() => {
    papersAPI.getCitationGraph(arxivId).then(data => setGraphData(data));
  }, [arxivId]);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(32, 33, 35, 0.95)', zIndex: 50, display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #565869' }}>
        <h3 style={{ margin: 0, color: '#fff' }}>Citation Network Explorer</h3>
        <button onClick={onClose} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>Close Graph</button>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Physics Graph Area */}
        <div style={{ flex: 2, background: '#111' }}>
          <ForceGraph2D
            graphData={graphData}
            nodeLabel="name"
            nodeColor={node => node.group === 1 ? '#10a37f' : '#6366f1'}
            nodeRelSize={8}
            linkColor={() => 'rgba(255,255,255,0.2)'}
            onNodeClick={node => {
              if (node.group === 2) setSelectedPaper(node);
            }}
          />
        </div>

        {/* Details Panel */}
        <div style={{ flex: 1, background: '#343541', padding: '2rem', overflowY: 'auto', color: '#ececf1', borderLeft: '1px solid #565869' }}>
          {selectedPaper ? (
            <>
              <h2 style={{ marginTop: 0 }}>{selectedPaper.name}</h2>
              <p style={{ color: '#aaa', fontSize: '14px' }}>
                <strong>Year:</strong> {selectedPaper.year} | <strong>Citations:</strong> {selectedPaper.citationCount}
              </p>
              <p style={{ color: '#10a37f', fontSize: '14px', fontStyle: 'italic' }}>
                {selectedPaper.authors?.join(', ')}
              </p>
              <hr style={{ borderColor: '#565869', margin: '1.5rem 0' }} />
              <h4>Abstract</h4>
              <p style={{ lineHeight: '1.6', fontSize: '14px' }}>{selectedPaper.abstract}</p>
            </>
          ) : (
            <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>
              Click on a blue citation node to view paper details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}