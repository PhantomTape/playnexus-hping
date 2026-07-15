import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Packet Results</h2>
        <div className="empty-state">
          <div className="empty-icon">📡</div>
          <h3>No Results Yet</h3>
          <p>Start an hping scan to see packet results.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Packet Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.statistics && (
          <>
            <div className="summary-item">
              <strong>Sent:</strong> {result.statistics.sent} | 
              <strong> Received:</strong> <span style={{ color: '#00ff00' }}>{result.statistics.received}</span> | 
              <strong> Lost:</strong> <span style={{ color: '#ff0000' }}>{result.statistics.lost}</span>
            </div>
            <div className="summary-item">
              <strong>Loss:</strong> {result.statistics.lossPercentage.toFixed(1)}%
            </div>
            {result.statistics.avgTime && (
              <div className="summary-item">
                <strong>Avg Time:</strong> {result.statistics.avgTime.toFixed(1)}ms
                {result.statistics.minTime && result.statistics.maxTime && (
                  <span> (Min: {result.statistics.minTime.toFixed(1)}ms, Max: {result.statistics.maxTime.toFixed(1)}ms)</span>
                )}
              </div>
            )}
          </>
        )}
        <div className="summary-item">
          <strong>Protocol:</strong> {result.protocol.toUpperCase()}
        </div>
      </div>

      <div className="results-content">
        {result.packets && result.packets.length > 0 ? (
          <div className="packets-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Packet Details</h3>
            <div className="packets-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              <table className="packets-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(0, 255, 255, 0.3)' }}>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>Sequence</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>Size</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>TTL</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>Time</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>Flags</th>
                  </tr>
                </thead>
                <tbody>
                  {result.packets.map((packet: any, index: number) => (
                    <tr key={index} style={{ borderBottom: '1px solid rgba(0, 255, 255, 0.1)' }}>
                      <td style={{ padding: '10px' }}>{packet.sequence}</td>
                      <td style={{ padding: '10px' }}>{packet.size} bytes</td>
                      <td style={{ padding: '10px' }}>{packet.ttl || 'N/A'}</td>
                      <td style={{ padding: '10px', color: packet.time ? '#00ff00' : '#ff0000' }}>
                        {packet.time ? `${packet.time}ms` : 'timeout'}
                      </td>
                      <td style={{ padding: '10px', fontFamily: 'monospace' }}>{packet.flags || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📡</div>
            <h3>No Packets Sent</h3>
            <p>No packets were sent or received.</p>
          </div>
        )}
      </div>
    </div>
  );
};
