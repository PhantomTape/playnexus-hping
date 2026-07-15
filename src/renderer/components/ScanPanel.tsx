import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('192.168.1.1');
  const [protocol, setProtocol] = useState<'icmp' | 'tcp' | 'udp'>('icmp');
  const [count, setCount] = useState(10);
  const [interval, setInterval] = useState(100);
  const [size, setSize] = useState(64);
  const [ttl, setTtl] = useState(64);
  const [port, setPort] = useState(80);
  const [flags, setFlags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        protocol,
        count: count > 0 ? count : undefined,
        interval: interval > 0 ? interval : undefined,
        size: size > 0 ? size : undefined,
        ttl: ttl > 0 ? ttl : undefined,
        port: protocol !== 'icmp' && port > 0 ? port : undefined,
        flags: flags || undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">hping Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target IP</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="192.168.1.1" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Protocol</label>
          <select value={protocol} onChange={(e) => setProtocol(e.target.value as 'icmp' | 'tcp' | 'udp')} className="glass-input neon-input" disabled={isScanning}>
            <option value="icmp">ICMP</option>
            <option value="tcp">TCP</option>
            <option value="udp">UDP</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Count: {count}</label>
          <input type="range" min="1" max="1000" value={count} onChange={(e) => setCount(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Interval: {interval}ms</label>
          <input type="range" min="10" max="1000" value={interval} onChange={(e) => setInterval(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Packet Size: {size} bytes</label>
          <input type="range" min="32" max="65507" value={size} onChange={(e) => setSize(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">TTL: {ttl}</label>
          <input type="range" min="1" max="255" value={ttl} onChange={(e) => setTtl(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {protocol !== 'icmp' && (
          <div className="form-group">
            <label className="form-label">Port: {port}</label>
            <input type="number" min="1" max="65535" value={port} onChange={(e) => setPort(parseInt(e.target.value) || 80)} className="glass-input neon-input" disabled={isScanning} />
          </div>
        )}
        {protocol === 'tcp' && (
          <div className="form-group">
            <label className="form-label">TCP Flags (optional)</label>
            <input type="text" value={flags} onChange={(e) => setFlags(e.target.value)} placeholder="SA, SYN, ACK, etc." className="glass-input neon-input" disabled={isScanning} />
          </div>
        )}
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop hping' : 'Start hping'}
        </button>
      </form>
    </div>
  );
};

