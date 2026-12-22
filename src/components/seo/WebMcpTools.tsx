'use client';

import { useEffect } from 'react';
import { SITE_URL, TOOLS } from '@/lib/site';
import { buildWhatsAppUrl, isValidPhone } from '@/lib/whatsapp';

const text = (value: unknown) => (typeof value === 'string' ? value : '');

/**
 * Registers the site's tools with WebMCP so in-browser AI agents can call them
 * directly. Does nothing in browsers without WebMCP.
 */
export function WebMcpTools() {
  useEffect(() => {
    const context = document.modelContext ?? navigator.modelContext;
    if (!context) return;

    const controller = new AbortController();
    const register = async (tool: Parameters<typeof context.registerTool>[0]) => {
      try {
        await context.registerTool(tool, { signal: controller.signal });
      } catch (err) {
        console.warn(`WebMCP tool "${tool.name}" was not registered.`, err);
      }
    };

    void register({
      name: 'create_whatsapp_link',
      description:
        'Create a free wa.me click-to-chat link from a phone number and an optional pre-filled message. Returns the link and a page where it can be turned into a QR code.',
      inputSchema: {
        type: 'object',
        properties: {
          countryCode: { type: 'string', description: 'Country dial code, for example "+91" or "44".' },
          phoneNumber: { type: 'string', description: 'Phone number without the country code.' },
          message: { type: 'string', description: 'Optional text that is already typed when the chat opens.' },
        },
        required: ['countryCode', 'phoneNumber'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const dial = text(input.countryCode);
        const phone = text(input.phoneNumber);
        if (!/\d/.test(dial) || !isValidPhone(dial, phone)) {
          return { error: 'Invalid number. Send the dial code in countryCode and the rest in phoneNumber.' };
        }
        const link = buildWhatsAppUrl(dial, phone, text(input.message));
        return { link, qrCodePage: `${SITE_URL}/whatsapp-qr-code-generator?link=${encodeURIComponent(link)}` };
      },
    });

    void register({
      name: 'list_whatsapp_tools',
      description: 'List the free WhatsApp tools on this site with their URLs.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      execute: async () => ({
        tools: TOOLS.map((t) => ({ name: t.name, description: t.description, url: `${SITE_URL}${t.slug}` })),
      }),
    });

    return () => controller.abort();
  }, []);

  return null;
}
