"use client";

import React, { useState } from 'react';
import { updateReservationStatus } from '@/app/actions/reservation';
import { Clock, CheckCircle2, User, Phone, PackageCheck } from 'lucide-react';

export function ReservationsWidgetClient({ initialReservations }: { initialReservations: any[] }) {
  const [reservations, setReservations] = useState(initialReservations);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setLoadingId(id);
    try {
      await updateReservationStatus(id, newStatus);
      setReservations(reservations.map(r => r.id === id ? { ...r, status: newStatus } : r).filter(r => r.status !== 'COLLECTED'));
    } catch (e) {
      console.error(e);
    }
    setLoadingId(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {reservations.map((res) => (
        <div key={res.id} className="bg-surface-container-high border border-outline-variant/10 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full tracking-wider uppercase ${res.status === 'PENDING' ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-primary-container text-on-primary-container'}`}>
                {res.status}
              </span>
            </div>
            <span className="text-xs text-outline">{new Date(res.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
          </div>
          
          <h4 className="text-lg font-bold text-white leading-tight mb-2">{res.medication.name_fr}</h4>
          
          <div className="space-y-1.5 mb-5 mt-4">
            <div className="flex items-center gap-2 text-sm text-on-surface-variant">
               <User size={14} className="text-outline" />
               <span className="font-medium text-white">{res.citizenName || 'Guest Citizen'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-on-surface-variant">
               <Phone size={14} className="text-outline" />
               <span className="font-medium">{res.citizenPhone || 'N/A'}</span>
            </div>
          </div>

          <div className="flex gap-2 relative z-10 w-full mt-auto">
            {res.status === 'PENDING' && (
              <button 
                onClick={() => handleStatusChange(res.id, 'CONFIRMED')}
                disabled={loadingId === res.id}
                className="w-full flex justify-center items-center gap-2 bg-primary text-on-primary font-bold py-2.5 rounded-xl text-sm active:scale-95 transition-transform disabled:opacity-50 border-none outline-none"
              >
                {loadingId === res.id ? <Clock size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                Confirm Stock
              </button>
            )}
            {res.status === 'CONFIRMED' && (
              <button 
                onClick={() => handleStatusChange(res.id, 'COLLECTED')}
                disabled={loadingId === res.id}
                className="w-full flex justify-center items-center gap-2 bg-secondary text-on-secondary font-bold py-2.5 rounded-xl text-sm active:scale-95 transition-transform disabled:opacity-50 border-none outline-none"
              >
                {loadingId === res.id ? <Clock size={16} className="animate-spin" /> : <PackageCheck size={16} />}
                Mark Collected
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
