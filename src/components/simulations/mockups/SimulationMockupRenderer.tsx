import React, { useState } from 'react';
import {
  MessageSquare,
  Smartphone,
  Mail,
  QrCode,
  Share2,
  ShoppingBag,
  AlertTriangle,
  Lock,
  Unlock,
  Eye,
  Paperclip,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import { MockupPayload } from '../../../types/simulations';

interface SimulationMockupRendererProps {
  mockup: MockupPayload;
}

export const SimulationMockupRenderer: React.FC<SimulationMockupRendererProps> = ({ mockup }) => {
  const [showLinkInspector, setShowLinkInspector] = useState(false);

  return (
    <div className="rounded-2xl border border-sentinel-700 bg-sentinel-950 overflow-hidden shadow-lg">
      {/* Safety Disclaimer Strip */}
      <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between gap-2 text-[11px] font-mono text-amber-600 dark:text-amber-300">
        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>FICTIONAL SIMULATION INTERFACE — SYNTHETIC DEMO DATA ONLY</span>
        </div>
        <span className="uppercase opacity-75 hidden sm:inline">{mockup.type} view</span>
      </div>

      {/* 1. CHAT CONVERSATION MOCKUP */}
      {mockup.type === 'chat' && (
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-sentinel-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {mockup.senderName}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {mockup.senderSubtext}
                </div>
              </div>
            </div>
            {mockup.isUnknownContact && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-500 dark:text-rose-400 text-[10px] font-bold">
                Unverified Sender
              </span>
            )}
          </div>

          <div className="space-y-2.5 py-2">
            {mockup.messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[90%] rounded-2xl p-3 text-xs leading-relaxed ${
                  msg.sender === 'them'
                    ? 'bg-sentinel-900 border border-sentinel-800 text-slate-800 dark:text-slate-200'
                    : 'ml-auto bg-sky-600 text-white'
                }`}
              >
                <p>{msg.text}</p>
                {msg.attachmentLabel && (
                  <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 font-mono text-[11px]">
                    <Paperclip className="w-3 h-3" />
                    <span>{msg.attachmentLabel}</span>
                  </div>
                )}
                {msg.suspiciousLink && (
                  <div className="mt-2 text-[11px] font-mono text-sky-500 underline break-all">
                    {msg.suspiciousLink}
                  </div>
                )}
                <div className="text-[10px] opacity-60 mt-1 text-right">{msg.time}</div>
              </div>
            ))}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono text-center pt-1 border-t border-sentinel-850">
            {mockup.platformName}
          </div>
        </div>
      )}

      {/* 2. SMS NOTIFICATION MOCKUP */}
      {mockup.type === 'sms' && (
        <div className="p-5 flex justify-center">
          <div className="w-full max-w-md rounded-3xl border-2 border-sentinel-700 bg-sentinel-900 p-4 space-y-3 shadow-inner">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 border-b border-sentinel-800 pb-2">
              <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                <Smartphone className="w-3.5 h-3.5 text-sky-400" />
                <span>{mockup.senderId}</span>
              </div>
              <span>{mockup.receivedTime}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-sentinel-950 border border-sentinel-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed space-y-2">
              <p>{mockup.messageText}</p>
              {mockup.embeddedUrl && (
                <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 font-mono text-[11px] text-rose-500 dark:text-rose-300 break-all">
                  {mockup.embeddedUrl}
                </div>
              )}
            </div>

            {mockup.phoneBadge && (
              <div className="text-[10px] font-mono text-center text-slate-500">
                {mockup.phoneBadge}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. EMAIL INBOX MOCKUP */}
      {mockup.type === 'email' && (
        <div className="p-4 space-y-3">
          <div className="p-3.5 rounded-xl bg-sentinel-900 border border-sentinel-800 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{mockup.subject}</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500 shrink-0">
                {mockup.receivedAt}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono pt-1 border-t border-sentinel-850">
              <div>
                <span className="text-slate-500">From: </span>
                <span className="text-slate-800 dark:text-slate-200">
                  {mockup.fromName} &lt;{mockup.fromEmail}&gt;
                </span>
              </div>
              <div>
                <span className="text-slate-500">To: </span>
                <span className="text-slate-800 dark:text-slate-200">{mockup.toEmail}</span>
              </div>
              {mockup.replyToEmail && (
                <div className="sm:col-span-2 text-amber-600 dark:text-amber-300">
                  <span className="text-slate-500">Reply-To: </span>
                  <span>{mockup.replyToEmail}</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-sentinel-900/60 border border-sentinel-800 space-y-3 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
            {mockup.bodyParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            {mockup.attachmentName && (
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 font-mono text-[11px]">
                <Paperclip className="w-3.5 h-3.5" />
                <span>Attachment: {mockup.attachmentName}</span>
              </div>
            )}

            {mockup.ctaLabel && (
              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => setShowLinkInspector((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white font-semibold text-xs hover:bg-sky-500 transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{mockup.ctaLabel} (Click to Inspect Link Safely)</span>
                </button>
                {showLinkInspector && (
                  <div className="p-3 rounded-xl bg-sentinel-950 border border-amber-500/40 text-[11px] font-mono space-y-1">
                    <div className="text-slate-400">
                      Visible Label: <span className="text-emerald-400">{mockup.ctaDisplayUrl}</span>
                    </div>
                    <div className="text-slate-400">
                      Actual Target URL:{' '}
                      <span className="text-rose-400 font-bold">{mockup.ctaActualUrl}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. ONLINE PAYMENT / UPI MOCKUP */}
      {mockup.type === 'upi' && (
        <div className="p-5 flex justify-center">
          <div className="w-full max-w-sm rounded-3xl bg-sentinel-900 border border-sentinel-700 p-5 space-y-4 shadow-lg">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-sky-500 dark:text-sky-400">{mockup.appLabel}</span>
              <span className="px-2 py-0.5 rounded-full bg-sentinel-850 border border-sentinel-800 text-[10px] font-mono text-slate-400">
                {mockup.mode === 'collect_request'
                  ? 'COLLECT REQUEST'
                  : mockup.mode === 'fake_receipt'
                  ? 'RECEIPT CHECK'
                  : 'QR PAY'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-sentinel-950 border border-sentinel-800 text-center space-y-2">
              <QrCode className="w-14 h-14 text-slate-400 mx-auto" />
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {mockup.counterpartyName}
              </div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {mockup.counterpartyVpa}
              </div>
              <div className="text-2xl font-extrabold font-mono text-amber-500 dark:text-amber-400">
                ₹{mockup.amountInr.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-sentinel-950/80 border border-sentinel-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {mockup.note}
            </div>

            {mockup.warningBannerText && (
              <div className="flex items-start gap-2 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-600 dark:text-rose-300">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{mockup.warningBannerText}</span>
              </div>
            )}

            <div className="w-full py-2.5 rounded-xl bg-sentinel-850 border border-sentinel-700 text-center text-xs font-semibold text-slate-500 dark:text-slate-300">
              Demo Action Shown: "{mockup.actionButtonLabel}"
            </div>
          </div>
        </div>
      )}

      {/* 5. SOCIAL MEDIA / VIDEO CALL MOCKUP */}
      {mockup.type === 'social' && (
        <div className="p-4 space-y-3">
          <div className="p-4 rounded-2xl bg-sentinel-900 border border-sentinel-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                  <Share2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>{mockup.displayName}</span>
                    {!mockup.isVerifiedBadge && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-500 font-mono">
                        Unverified
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {mockup.handle} • {mockup.platform}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-amber-600 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
              Signal Clues: {mockup.accountAgeNote}
            </div>

            {mockup.headline && (
              <div className="text-xs font-bold text-rose-500 dark:text-rose-400">
                {mockup.headline}
              </div>
            )}

            <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed bg-sentinel-950 p-3.5 rounded-xl border border-sentinel-800">
              {mockup.content}
            </p>

            {mockup.suspiciousLink && (
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 font-mono text-[11px] text-rose-500 dark:text-rose-300 break-all">
                Link Shared: {mockup.suspiciousLink}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. SHOPPING WEBSITE MOCKUP */}
      {mockup.type === 'shopping' && (
        <div className="p-4 space-y-3">
          {/* Fake Browser Address Bar */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sentinel-900 border border-sentinel-800 text-xs font-mono">
            {mockup.isHttps ? (
              <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            ) : (
              <Unlock className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            )}
            <span className={mockup.isHttps ? 'text-slate-300' : 'text-rose-400'}>
              {mockup.browserUrl}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-sentinel-900 border border-sentinel-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                <ShoppingBag className="w-4 h-4 text-sky-400" />
                <span>{mockup.storeName}</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-500 dark:text-rose-400 text-[11px] font-bold animate-pulse">
                <Clock className="w-3 h-3" />
                {mockup.countdownText}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-sentinel-950 border border-sentinel-800 space-y-2">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {mockup.productTitle}
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-xl font-extrabold text-emerald-500 font-mono">
                  ₹{mockup.salePriceInr.toLocaleString('en-IN')}
                </span>
                <span className="text-xs line-through text-slate-500 font-mono">
                  ₹{mockup.originalPriceInr.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] font-bold text-rose-500">90% OFF</span>
              </div>
              <div className="text-xs text-amber-600 dark:text-amber-300 font-medium">
                {mockup.paymentOptionsText}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {mockup.sellerNote}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
