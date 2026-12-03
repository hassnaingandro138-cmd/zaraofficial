import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/products';
import { Product } from '../types';
import {
  buildEmergencyStoreFallback,
  tryLocalInstantReply
} from '../utils/storeChatFallback';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const PRODUCT_TAG_REGEX = /\[\[PRODUCT:([a-z0-9-]+)\]\]/gi;

function extractProductsFromMessage(
  rawText: string,
  includeKeywordFallback: boolean
): {
  cleanText: string;
  products: Product[];
} {
  const seenIds = new Set<string>();
  const matched: Product[] = [];

  for (const match of rawText.matchAll(PRODUCT_TAG_REGEX)) {
    const slug = match[1]?.toLowerCase();
    const found = PRODUCTS.find(
      (p) => p.slug.toLowerCase() === slug || p.id.toLowerCase() === slug
    );
    if (found && !seenIds.has(found.id)) {
      seenIds.add(found.id);
      matched.push(found);
    }
  }

  const cleanText = rawText
    .replace(PRODUCT_TAG_REGEX, '')
    .replace(/\[\[PRODUCT:[^\]]*$/i, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (includeKeywordFallback && matched.length === 0 && cleanText.length > 0) {
    const lower = cleanText.toLowerCase();
    for (const p of PRODUCTS) {
      if (lower.includes(p.name.toLowerCase()) && !seenIds.has(p.id)) {
        seenIds.add(p.id);
        matched.push(p);
      }
      if (matched.length >= 4) break;
    }
  }

  return { cleanText, products: matched };
}

interface ZaraOfficialChatEmbedProps {
  onSelectProduct?: (slug: string) => void;
}

export const ZaraOfficialChatEmbed: React.FC<ZaraOfficialChatEmbedProps> = ({
  onSelectProduct
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleOpenProductInStore = (slug: string) => {
    if (onSelectProduct) {
      onSelectProduct(slug);
      return;
    }
    try {
      window.parent?.postMessage({ type: 'ZARA_NAVIGATE_PRODUCT', slug }, '*');
    } catch {
      // ignore if standalone
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed
    };

    // Instant client-side fast-path for greetings, catalog, prices, delivery, WhatsApp
    const localReply = tryLocalInstantReply(trimmed);
    if (localReply) {
      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: `model-${Date.now() + 1}`, role: 'model', text: localReply }
      ]);
      setInput('');
      return;
    }

    const modelMsgId = `model-${Date.now() + 1}`;
    const historySnapshot = messages
      .filter((m) => m.text.trim().length > 0)
      .slice(-6)
      .map((m) => ({
        role: m.role,
        text: m.text
      }));

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: modelMsgId, role: 'model', text: '' }
    ]);
    setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 14000);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot
        }),
        signal: controller.signal
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('FALLBACK_LOCAL');
      }

      const data = (await res.json()) as { text?: string; error?: string };
      const replyText = data?.text?.trim();
      if (!replyText) {
        throw new Error(data?.error || 'FALLBACK_LOCAL');
      }

      setMessages((prev) =>
        prev.map((m) => (m.id === modelMsgId ? { ...m, text: replyText } : m))
      );
    } catch {
      const fallback = buildEmergencyStoreFallback(trimmed);
      setMessages((prev) =>
        prev.map((m) => (m.id === modelMsgId ? { ...m, text: fallback } : m))
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-gradient-to-b from-[#FDF9F0] to-[#F6EBD4] text-[#2B2214]">
      {/* Clean Light-Gold Message Area — Zero Preset Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, idx) => {
          const isLastModel = msg.role === 'model' && idx === messages.length - 1;
          const isWaiting = isLastModel && isLoading && msg.text.length === 0;
          const parsed =
            msg.role === 'model'
              ? extractProductsFromMessage(msg.text, !isWaiting)
              : { cleanText: msg.text, products: [] as Product[] };

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              } space-y-2`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#c49a45] text-white rounded-br-sm shadow-xs'
                    : 'bg-[#FFFDF7] border border-[#E5D3A7] text-[#2B2214] rounded-bl-sm shadow-xs'
                }`}
              >
                {parsed.cleanText ? (
                  parsed.cleanText
                ) : isWaiting ? (
                  <span className="inline-flex items-center gap-1.5 text-[#8A7342]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c49a45] animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c49a45] animate-pulse [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c49a45] animate-pulse [animation-delay:300ms]" />
                  </span>
                ) : (
                  'Please try asking again or message WhatsApp 0313-8344536.'
                )}
              </div>

              {/* Visual Product Cards with Image, Price & Quick Actions */}
              {parsed.products.length > 0 && (
                <div className="w-full max-w-[92%] space-y-2">
                  {parsed.products.map((product) => (
                    <div
                      key={product.id}
                      className="bg-[#FFFDF7] border border-[#DFC995] rounded-xl p-2.5 flex items-center gap-3 shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => handleOpenProductInStore(product.slug)}
                        className="w-18 aspect-[3/4] rounded-lg overflow-hidden bg-[#F2E7CF] shrink-0 cursor-pointer"
                      >
                        <img
                          src={product.primaryImage}
                          alt={product.name}
                          style={{
                            objectPosition: product.primaryObjectPosition || 'center top',
                            filter: product.primaryFilter
                          }}
                          className="w-full h-full object-cover"
                        />
                      </button>

                      <div className="flex-1 min-w-0">
                        <p className="font-editorial text-base leading-tight text-[#2B2214] truncate">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-[#7D683C] truncate mt-0.5">
                          {product.subtitle}
                        </p>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-xs font-semibold text-[#54141B] tabular-nums">
                            {formatPKR(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-[10.5px] text-[#9A8556] line-through tabular-nums">
                              {formatPKR(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[#7D683C] mt-0.5">
                          Sizes: {product.sizes.join(' · ')}
                        </p>

                        <div className="mt-2 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenProductInStore(product.slug)}
                            className="px-2.5 py-1 rounded-md bg-[#c49a45] hover:bg-[#b28938] text-white text-[10px] font-medium uppercase tracking-[0.1em] inline-flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <span>View</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                          <a
                            href={buildProductWhatsAppUrl({
                              product,
                              size: product.sizes.includes('M') ? 'M' : product.sizes[0]
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 rounded-md border border-[#1E5631]/40 text-[#1E5631] hover:bg-[#1E5631] hover:text-white text-[10px] font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer"
                          >
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <div ref={scrollEndRef} />
      </div>

      {/* Light-Gold Input Bar */}
      <form
        onSubmit={sendMessage}
        className="p-3 bg-[#F6EBD4]/90 border-t border-[#E5D3A7] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Zara Official AI..."
          aria-label="Message Zara Official AI"
          className="flex-1 h-10 px-3.5 bg-[#FFFDF8] border border-[#DFC995] rounded-xl text-xs sm:text-sm text-[#2B2214] placeholder:text-[#9A8556] focus:outline-none focus:border-[#c49a45]"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
          className="w-10 h-10 rounded-xl bg-[#c49a45] hover:bg-[#b28938] text-white flex items-center justify-center transition-colors disabled:opacity-45 cursor-pointer shrink-0 shadow-xs"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
