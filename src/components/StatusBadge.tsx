import React from 'react';
import type { VerificationStatus } from '../types/brand';

export const StatusBadge: React.FC<{ status: VerificationStatus }> = ({ status }) => {
  if (status === 'verified') {
    return <span className="badge badge--success">已核实</span>;
  }
  if (status === 'partial') {
    return <span className="badge badge--warning">部分已核实</span>;
  }
  return <span className="badge badge--neutral">官方资料待核实</span>;
};

export const SponsoredBadge: React.FC<{ label?: string }> = ({ label = '重点推荐 · 商业推广' }) => (
  <span className="badge badge--champagne">{label}</span>
);
