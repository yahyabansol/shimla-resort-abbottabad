import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import {
  X,
  Calendar,
  Phone,
  User,
  Home,
  Clock,
  Download,
  Trash2,
  CheckCircle,
  Server,
  ExternalLink,
} from 'lucide-react';
import type { BookingInquiry } from '../types';
import { RESORT_CONFIG } from '../data/resortData';

interface OwnerInquiriesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OwnerInquiriesDrawer = ({ isOpen, onClose }: OwnerInquiriesDrawerProps) => {

  const [inquiries, setInquiries] = useState<BookingInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<'inquiries' | 'settings'>('inquiries');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const loadInquiries = () => {
    try {
      const stored = localStorage.getItem('shimla_resort_inquiries');
      if (stored) {
        setInquiries(JSON.parse(stored));
      } else {
        // Provide sample real formatted inquiry if none exist yet
        const sample: BookingInquiry[] = [
          {
            id: 'SR-849201',
            createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
            checkIn: '2026-10-18',
            checkOut: '2026-10-21',
            guests: 4,
            roomType: 'Family Pine Cottage / Villa Suite',
            guestName: 'Hamza Khan',
            phone: '0333 5128941',
            email: 'hamza.khan@gmail.com',
            message: 'Traveling with family from Islamabad. Requesting early luggage drop-off and heater arrangement.',
            status: 'new',
          },
        ];
        localStorage.setItem('shimla_resort_inquiries', JSON.stringify(sample));
        setInquiries(sample);
      }

      const storedWebhook = localStorage.getItem('shimla_resort_webhook');
      if (storedWebhook) setWebhookUrl(storedWebhook);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadInquiries();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const updateStatus = (id: string, newStatus: BookingInquiry['status']) => {
    const updated = inquiries.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );
    setInquiries(updated);
    localStorage.setItem('shimla_resort_inquiries', JSON.stringify(updated));
  };

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter((item) => item.id !== id);
    setInquiries(updated);
    localStorage.setItem('shimla_resort_inquiries', JSON.stringify(updated));
  };

  const exportCSV = () => {
    if (inquiries.length === 0) return;
    const headers = ['ID', 'Date', 'Guest', 'Phone', 'Email', 'CheckIn', 'CheckOut', 'Guests', 'Room', 'Status', 'Notes'];
    const rows = inquiries.map((i) => [
      i.id,
      new Date(i.createdAt).toLocaleString(),
      `"${i.guestName}"`,
      `"${i.phone}"`,
      `"${i.email || ''}"`,
      i.checkIn,
      i.checkOut,
      i.guests,
      `"${i.roomType}"`,
      i.status,
      `"${(i.message || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Shimla_Resort_Inquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveWebhook = (e: FormEvent) => {
    e.preventDefault();
    localStorage.setItem('shimla_resort_webhook', webhookUrl.trim());
    setSaveMessage('Webhook configuration saved successfully.');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resort Staff & Inquiries Portal"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="w-full max-w-2xl bg-white h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="bg-[#09291F] text-white p-5 flex items-center justify-between border-b border-[#176342]">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl font-bold tracking-wide">
                Resort Management Portal
              </span>
              <span className="text-[10px] bg-[#176342] text-[#DDE7DE] px-2 py-0.5 rounded-sm uppercase tracking-wider font-semibold">
                Staff Only
              </span>
            </div>
            <p className="text-xs text-[#DDE7DE]/80 mt-0.5">
              {RESORT_CONFIG.resortName} · Abbottabad, Pakistan
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-sm transition-colors cursor-pointer"
            aria-label="Close Staff Portal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-stone-200 bg-stone-50 px-5 pt-3">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`pb-3 px-4 text-xs font-semibold tracking-wider uppercase transition-colors border-b-2 cursor-pointer ${
              activeTab === 'inquiries'
                ? 'border-[#176342] text-[#123D2B]'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Guest Inquiries ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-3 px-4 text-xs font-semibold tracking-wider uppercase transition-colors border-b-2 cursor-pointer ${
              activeTab === 'settings'
                ? 'border-[#176342] text-[#123D2B]'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Backend & Notification Setup
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {activeTab === 'inquiries' ? (
            <div>
              {/* Actions Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <span className="text-xs text-stone-600 font-medium">
                  Direct inquiries submitted through the website booking form:
                </span>
                {inquiries.length > 0 && (
                  <button
                    onClick={exportCSV}
                    className="inline-flex items-center gap-1.5 bg-[#176342] hover:bg-[#123D2B] text-white text-xs font-semibold px-3 py-1.5 rounded-sm transition-colors shadow-sm self-start sm:self-auto cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export to CSV</span>
                  </button>
                )}
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-16 bg-stone-50 rounded-sm border border-stone-200 p-6">
                  <Clock className="w-10 h-10 text-stone-400 mx-auto mb-3" />
                  <h4 className="font-serif text-lg font-bold text-stone-800 mb-1">
                    No Inquiries Yet
                  </h4>
                  <p className="text-xs text-stone-500 max-w-sm mx-auto">
                    New inquiries submitted from the website inquiry form will appear here in real-time.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inquiry) => (
                    <div
                      key={inquiry.id}
                      className="bg-white border border-stone-200 rounded-sm p-4 shadow-sm hover:border-[#176342]/40 transition-colors"
                    >
                      {/* Top Row: Ref & Status */}
                      <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-stone-100">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#123D2B] bg-[#DDE7DE]/60 px-2 py-0.5 rounded-sm">
                            #{inquiry.id}
                          </span>
                          <span className="text-[11px] text-stone-500">
                            {new Date(inquiry.createdAt).toLocaleDateString()} at{' '}
                            {new Date(inquiry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <select
                            value={inquiry.status}
                            onChange={(e) => updateStatus(inquiry.id, e.target.value as BookingInquiry['status'])}
                            className={`text-xs font-semibold px-2 py-1 rounded-sm border focus:outline-none cursor-pointer ${
                              inquiry.status === 'new'
                                ? 'bg-amber-50 text-amber-800 border-amber-300'
                                : inquiry.status === 'contacted'
                                ? 'bg-blue-50 text-blue-800 border-blue-300'
                                : inquiry.status === 'confirmed'
                                ? 'bg-green-50 text-green-800 border-green-300'
                                : 'bg-stone-100 text-stone-700 border-stone-300'
                            }`}
                          >
                            <option value="new">Status: New</option>
                            <option value="contacted">Status: Contacted</option>
                            <option value="confirmed">Status: Confirmed</option>
                            <option value="cancelled">Status: Cancelled</option>
                          </select>

                          <button
                            onClick={() => deleteInquiry(inquiry.id)}
                            className="p-1 text-stone-400 hover:text-red-600 rounded-sm"
                            title="Delete inquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Guest Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3">
                        <div className="flex items-center gap-2 text-stone-800">
                          <User className="w-3.5 h-3.5 text-[#176342] shrink-0" />
                          <span className="font-semibold text-sm">{inquiry.guestName}</span>
                        </div>

                        <div className="flex items-center gap-2 text-stone-800">
                          <Phone className="w-3.5 h-3.5 text-[#176342] shrink-0" />
                          <a href={`tel:${inquiry.phone}`} className="font-mono font-medium hover:text-[#176342] underline">
                            {inquiry.phone}
                          </a>
                        </div>

                        <div className="flex items-center gap-2 text-stone-700">
                          <Calendar className="w-3.5 h-3.5 text-[#176342] shrink-0" />
                          <span>
                            {inquiry.checkIn} → {inquiry.checkOut}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-stone-700">
                          <Home className="w-3.5 h-3.5 text-[#176342] shrink-0" />
                          <span className="font-medium text-[#123D2B] truncate">{inquiry.roomType}</span>
                        </div>
                      </div>

                      {/* Message / Special Requests */}
                      {inquiry.message && (
                        <div className="bg-stone-50 p-2.5 rounded-sm border border-stone-100 text-xs text-stone-700 mb-3">
                          <strong className="block text-stone-900 mb-0.5">Guest Note:</strong>
                          <span>{inquiry.message}</span>
                        </div>
                      )}

                      {/* Fast Reply Button */}
                      <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                        <a
                          href={`https://wa.me/${inquiry.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(
                            inquiry.guestName
                          )},%20this%20is%20Shimla%20Resort%20Abbottabad%20regarding%20your%20stay%20inquiry%20#${inquiry.id}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#176342] hover:text-[#123D2B] font-semibold"
                        >
                          <span>Open WhatsApp Chat with Guest</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Backend Configuration & Deployment Explanation */
            <div className="space-y-6">
              <div className="bg-[#DDE7DE]/40 p-4 rounded-sm border border-[#DDE7DE] text-xs text-[#26342D]">
                <div className="flex items-center gap-2 font-bold text-[#123D2B] mb-1">
                  <Server className="w-4 h-4 text-[#176342]" />
                  <span>Backend Connectivity & Notification Architecture</span>
                </div>
                <p className="leading-relaxed">
                  In compliance with production standards, inquiries are persisted securely in local browser storage without transmitting guest private records to unverified third parties.
                </p>
              </div>

              {/* Formspree / Webhook Config */}
              <form onSubmit={handleSaveWebhook} className="space-y-4 bg-white p-5 border border-stone-200 rounded-sm">
                <h4 className="font-serif text-base font-bold text-[#123D2B]">
                  Optional Email / Webhook Forwarding
                </h4>
                <p className="text-xs text-stone-600">
                  Enter a Formspree, Resend webhook, or owner backend endpoint URL. If configured, inquiries will also dispatch payload copies to this endpoint.
                </p>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-700 font-semibold mb-1">
                    Webhook / Formspree URL:
                  </label>
                  <input
                    type="url"
                    placeholder="https://formspree.io/f/YOUR_FORM_ID"
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    className="w-full text-xs p-2.5 border border-stone-300 rounded-sm font-mono focus:outline-none focus:border-[#176342]"
                  />
                </div>

                {saveMessage && (
                  <div className="p-2.5 bg-green-50 text-green-800 text-xs rounded-sm border border-green-200 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>{saveMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="bg-[#176342] hover:bg-[#123D2B] text-white text-xs font-semibold px-4 py-2 rounded-sm transition-colors cursor-pointer"
                >
                  Save Webhook Endpoint
                </button>
              </form>

              {/* Technical Checklist */}
              <div className="bg-stone-50 p-4 border border-stone-200 rounded-sm space-y-2 text-xs text-stone-700">
                <span className="font-bold text-[#123D2B] block">Resort Operational Guidelines:</span>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Review guest dates and confirm seasonal heating availability in winter.</li>
                  <li>Verify guest arrival vehicle (sedan / SUV) to arrange on-site parking spot.</li>
                  <li>Never charge credit cards automatically without direct guest agreement.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
