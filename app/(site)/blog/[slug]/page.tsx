import Link from 'next/link';
import { notFound } from 'next/navigation';
import { collection, query, where, getDocs, limit, doc, getDoc } from 'firebase/firestore';
import { db } from '@/app/lib/firebase';
import { marked } from 'marked';
import TableOfContents from '@/components/TableOfContents';
import BuildersResourceWidget from '@/components/BuildersResourceWidget';

// =========================================================================
// HANDBOOK PROMO SETTINGS (UNIVERSAL $12 PRICE & GUMROAD LINK)
// =========================================================================
const HANDBOOK_CTA = {
  href: '/handbook',
  gumroadUrl: 'https://craftsman353.gumroad.com/l/miniature-rescue-handbook',
  price: '$12',
  badge: 'Illustrated Edition v2 • Rescue Handbook ($12)',
  defaultButton: 'Get the Handbook ($12) ↗',
  footerButton: 'Get the Rescue Handbook — $12 ↗',
};

// Helper to safely fetch a post by slug across both collections
async function getPostBySlug(slug: string): Promise<Record<string, any> | null> {
  if (!slug) return null;

  const collections = ['blog', 'reviews'];

  try {
    for (const col of collections) {
      const q = query(collection(db, col), where('slug', '==', slug), limit(1));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        return snapshot.docs[0].data();
      }
    }

    // Fallback: Check if the slug is a direct Document ID
    for (const col of collections) {
      const docRef = doc(db, col, slug);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      }
    }
  } catch (error) {
    console.error('Firestore fetch error for slug:', slug, error);
  }

  return null;
}

// Next.js 16 requires awaiting params as a Promise
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found | CraftsAndKits' };
  }

  const rawText =
    typeof post.content === 'string'
      ? post.content.replace(/(<([^>]+)>)/gi, '').substring(0, 155)
      : '';

  return {
    title: post.seoTitle || post.title || 'CraftsAndKits',
    description: post.metaDescription || rawText,
    alternates: {
      canonical: `https://www.craftsandkits.com/blog/${slug}`,
    },
  };
}

// Decodes escaped HTML entities (&lt;p&gt; -> <p>) so CKEditor HTML never prints as raw code
function decodeHtmlEntities(str: string): string {
  let decoded = str;
  for (let i = 0; i < 2; i++) {
    decoded = decoded
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&');
  }
  decoded = decoded
    .replace(/<p>\s*(<(?:p|h[1-6]|ul|ol|figure|table|blockquote|div)\b)/gi, '$1')
    .replace(/(<\/(?:p|h[1-6]|ul|ol|figure|table|blockquote|div)>)\s*<\/p>/gi, '$1');
  return decoded;
}

// Strips HTML tags and whitespace if CKEditor auto-linked a URL inside a shortcode
function cleanUrl(rawUrl?: string): string {
  if (!rawUrl) return '#';
  const stripped = rawUrl.replace(/<[^>]+>/g, '').trim();
  if (!stripped) return '#';
  return stripped;
}

// Automatically adds id="slugified-heading" to <h2> and <h3> tags so TableOfContents jump-links work
function injectHeadingIds(html: string): string {
  return html.replace(/<(h[23])([^>]*)>(.*?)<\/\1>/gi, (match, tag, attrs, innerHTML) => {
    if (attrs.includes('id=')) return match;
    const plainText = innerHTML.replace(/<[^>]+>/g, '').trim();
    const id = plainText
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    return `<${tag}${attrs} id="${id}">${innerHTML}</${tag}>`;
  });
}

// Intercepts custom shortcodes into React components and renders CKEditor HTML / Markdown cleanly
const renderContent = (rawContent: string) => {
  if (!rawContent || typeof rawContent !== 'string') return null;

  // 1. Decode any escaped HTML (&lt;p&gt; -> <p>) first
  const decodedContent = decodeHtmlEntities(rawContent);

  // 2. Strip CKEditor's injected <p> tags around shortcodes
  const cleanContent = decodedContent.replace(/<p>\s*(\[[\s\S]*?\]|ADVERTISEMENT)\s*<\/p>/gi, '$1');

  // 3. Split string to isolate shortcodes (including [GUMROAD_BOX] and [IMAGE])
  const parts = cleanContent.split(
    /(\[WINNER_BOX[\s\S]*?\]|\[QUICK_PICK[\s\S]*?\]|\[AMAZON_CARD[\s\S]*?\]|\[BOUNTY_BUTTON[\s\S]*?\]|\[GUMROAD_BOX[\s\S]*?\]|\[IMAGE[\s\S]*?\]|ADVERTISEMENT)/g
  );

  return parts.map((part, index) => {
    if (!part) return null;

    if (part === 'ADVERTISEMENT') {
      return (
        <div
          key={index}
          id="mediavine-target-slot"
          className="my-8 w-full h-auto min-h-[250px] bg-gray-50 flex items-center justify-center text-gray-400 text-sm border border-dashed border-gray-300 not-prose"
        >
          Advertisement Placeholder
        </div>
      );
    }

    if (part.startsWith('[WINNER_BOX')) {
      const [title, text] = part
        .replace(/^\[WINNER_BOX\s*\|\|\s*/i, '')
        .replace(/\]$/, '')
        .split(/\s*\|\|\s*/);
      return (
        <div
          key={index}
          className="my-8 p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg shadow-sm not-prose"
        >
          <h4 className="text-amber-800 font-bold text-lg mb-2 flex items-center gap-2">
            🏆 {title || 'The Short Answer'}
          </h4>
          <p className="text-amber-900 leading-relaxed m-0">{text || ''}</p>
        </div>
      );
    }

    if (part.startsWith('[QUICK_PICK')) {
      const [name, desc, rawLink1, rawLink2, promo] = part
        .replace(/^\[QUICK_PICK\s*\|\|\s*/i, '')
        .replace(/\]$/, '')
        .split(/\s*\|\|\s*/);

      const link1 = cleanUrl(rawLink1);
      const link2 = rawLink2 ? cleanUrl(rawLink2) : '';
      const isDual = !!link2 && link2 !== '#';

      return (
        <div
          key={index}
          className="my-10 border-2 border-blue-600 rounded-xl p-6 bg-white shadow-md relative mt-12 not-prose"
        >
          <span className="absolute -top-4 left-6 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
            Top Pick
          </span>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{name || 'Top Pick'}</h3>
          <p className="text-gray-700 mb-6">{desc || ''}</p>

          <div className="flex flex-col sm:flex-row gap-4">
            {isDual ? (
              <>
                <a
                  href={link1}
                  target="_blank"
                  rel="sponsored noopener"
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-transform hover:scale-105 flex flex-col items-center justify-center shadow-md"
                >
                  <span className="text-lg">Buy Direct from Rolife ↗</span>
                  {promo && (
                    <span className="text-sm text-amber-200 mt-1 font-extrabold">
                      Promo Code: {promo}
                    </span>
                  )}
                </a>
                <a
                  href={link2}
                  target="_blank"
                  rel="sponsored noopener"
                  className="flex-1 text-center bg-orange-500 hover:bg-orange-600 text-gray-900 font-bold py-3 px-4 rounded-xl transition-transform hover:scale-105 flex flex-col items-center justify-center shadow-md"
                >
                  <span className="text-lg">Buy on Amazon ↗</span>
                  <span className="text-sm text-orange-950 mt-1 opacity-80">
                    Prime Fast Shipping
                  </span>
                </a>
              </>
            ) : (
              <a
                href={link1}
                target="_blank"
                rel="sponsored noopener"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Check Price on Amazon ↗
              </a>
            )}
          </div>
        </div>
      );
    }

    if (part.startsWith('[AMAZON_CARD')) {
      const [title, badge, rawImg, rawLink1, rawLink2, promo] = part
        .replace(/^\[AMAZON_CARD\s*\|\|\s*/i, '')
        .replace(/\]$/, '')
        .split(/\s*\|\|\s*/);

      const img = cleanUrl(rawImg);
      const link1 = cleanUrl(rawLink1);
      const link2 = rawLink2 ? cleanUrl(rawLink2) : '';
      const isDual = !!link2 && link2 !== '#';

      return (
        <div
          key={index}
          className="my-8 flex flex-col md:flex-row gap-6 p-6 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow not-prose"
        >
          <div className="w-full md:w-1/3 flex justify-center items-center relative">
            {badge && badge !== 'none' && (
              <span className="absolute top-0 left-0 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg rounded-tl-lg">
                {badge}
              </span>
            )}
            {img && img !== '#' && (
              <img src={img} alt={title || 'Product'} className="max-h-48 object-contain" />
            )}
          </div>
          <div className="w-full md:w-2/3 flex flex-col justify-center">
            <h3 className="text-lg font-bold text-gray-900 mb-4">{title || ''}</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              {isDual ? (
                <>
                  <a
                    href={link1}
                    target="_blank"
                    rel="sponsored noopener"
                    className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex flex-col items-center justify-center"
                  >
                    <span>Buy Direct from Rolife ↗</span>
                    {promo && (
                      <span className="text-xs text-amber-200 mt-0.5 font-extrabold">
                        Promo Code: {promo}
                      </span>
                    )}
                  </a>
                  <a
                    href={link2}
                    target="_blank"
                    rel="sponsored noopener"
                    className="flex-1 text-center bg-orange-400 hover:bg-orange-500 text-gray-900 font-bold py-3 px-4 rounded-lg transition-colors flex flex-col items-center justify-center"
                  >
                    <span>View on Amazon ↗</span>
                    <span className="text-xs text-orange-950 mt-0.5 opacity-80">Prime Shipping</span>
                  </a>
                </>
              ) : (
                <a
                  href={link1}
                  target="_blank"
                  rel="sponsored noopener"
                  className="w-full md:w-auto text-center bg-orange-400 hover:bg-orange-500 text-gray-900 font-bold py-3 px-6 rounded-lg transition-colors"
                >
                  View on Amazon ↗
                </a>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (part.startsWith('[BOUNTY_BUTTON')) {
      const [cta, rawLink1, rawLink2, promo] = part
        .replace(/^\[BOUNTY_BUTTON\s*\|\|\s*/i, '')
        .replace(/\]$/, '')
        .split(/\s*\|\|\s*/);

      const link1 = cleanUrl(rawLink1);
      const link2 = rawLink2 ? cleanUrl(rawLink2) : '';
      const isDual = !!link2 && link2 !== '#';

      return (
        <div key={index} className="my-8 not-prose flex flex-col sm:flex-row gap-4 justify-center">
          {isDual ? (
            <>
              <a
                href={link1}
                target="_blank"
                rel="sponsored noopener"
                className="w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-md transition-transform hover:scale-105 flex flex-col items-center"
              >
                <span className="text-lg">{cta || 'Buy Direct ↗'}</span>
                {promo && (
                  <span className="text-sm text-amber-200 mt-1 font-extrabold">
                    Code: {promo}
                  </span>
                )}
              </a>
              <a
                href={link2}
                target="_blank"
                rel="sponsored noopener"
                className="w-full sm:w-auto text-center bg-orange-500 hover:bg-orange-600 text-gray-900 font-bold py-4 px-8 rounded-xl shadow-md transition-transform hover:scale-105 flex flex-col items-center"
              >
                <span className="text-lg">Buy on Amazon ↗</span>
                <span className="text-sm text-orange-950 mt-1 opacity-80">Prime Shipping</span>
              </a>
            </>
          ) : (
            <a
              href={link1}
              target="_blank"
              rel="sponsored noopener"
              className="inline-block w-full md:w-auto text-center bg-orange-400 hover:bg-orange-500 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-sm transition-transform hover:scale-105"
            >
              {cta || 'Check Price ↗'}
            </a>
          )}
        </div>
      );
    }

    if (part.startsWith('[GUMROAD_BOX')) {
      const [headline, body, btnText] = part
        .replace(/^\[GUMROAD_BOX\s*\|\|\s*/i, '')
        .replace(/\]$/, '')
        .split(/\s*\|\|\s*/);
      return (
        <div
          key={index}
          className="my-10 p-6 md:p-8 bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl shadow-lg relative overflow-hidden not-prose"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 md:w-2/3">
              <span className="inline-block bg-[#C59B43] text-[#132238] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                {HANDBOOK_CTA.badge}
              </span>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-white leading-snug pt-1">
                {headline || `Save Your Next Build Before Glue Dries (${HANDBOOK_CTA.price})`}
              </h3>
              <p className="text-slate-200 text-sm md:text-base leading-relaxed m-0">
                {body ||
                  `Get 25 numbered workshop fixes, 6 editorial photos, 8 custom diagrams, and printable glue, scale, and LED charts in The Miniature Maker's Rescue Handbook for just ${HANDBOOK_CTA.price}.`}
              </p>
            </div>
            <div className="w-full md:w-auto flex-shrink-0">
              <a
                href={HANDBOOK_CTA.gumroadUrl}
                target="_blank"
                rel="noopener"
                className="block w-full md:w-auto text-center bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold py-3.5 px-6 rounded-xl shadow-md transition-transform hover:scale-105 text-sm md:text-base"
              >
                {btnText || HANDBOOK_CTA.defaultButton}
              </a>
            </div>
          </div>
        </div>
      );
    }

    if (part.startsWith('[IMAGE')) {
      const [rawSrc, caption] = part
        .replace(/^\[IMAGE\s*\|\|\s*/i, '')
        .replace(/\]$/, '')
        .split(/\s*\|\|\s*/);
      const src = cleanUrl(rawSrc);
      return (
        <figure key={index} className="my-8 not-prose">
          <img
            src={src}
            alt={caption || 'Miniature build photo'}
            className="w-full rounded-xl shadow-sm object-cover"
          />
          {caption && (
            <figcaption className="mt-2 text-center text-sm text-gray-500 italic">
              {caption}
            </figcaption>
          )}
        </figure>
      );
    }

    if (part.trim() === '') return null;

    // Render HTML directly if already formatted by CKEditor, otherwise parse Markdown
    const hasHtmlTags = /<(?:p|h[1-6]|ul|ol|li|figure|table|div|strong|em|a)\b/i.test(part);
    const parsedHtml = hasHtmlTags
      ? part
      : (marked.parse(part, { async: false }) as string);

    const finalHtml = injectHeadingIds(parsedHtml);

    return (
      <div
        key={index}
        className="ckeditor-body space-y-4 text-gray-800 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: finalHtml }}
      />
    );
  });
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const post = await getPostBySlug(slug);

  if (!post) return notFound();

  const AnyTOC = TableOfContents as any;
  const cleanHtmlForToc = decodeHtmlEntities(post.content || '');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
      {/* Sticky Left Sidebar */}
      <aside className="w-full lg:w-1/4 flex-col gap-8 hidden lg:flex relative">
        <div className="sticky top-24">
          <AnyTOC content={cleanHtmlForToc} />
          <div className="mt-8">
            <BuildersResourceWidget />
          </div>
        </div>
      </aside>

      {/* Main Content Body */}
      <article className="w-full lg:w-3/4">
        <header className="mb-10">
          <p className="text-sm text-blue-600 font-bold uppercase tracking-wider mb-2">
            {post.category}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-600 text-sm border-b border-gray-200 pb-8">
            <span>
              By <strong>Rashy Michaels</strong>
            </span>
            <span>•</span>
            <span>
              {post.updatedAt
                ? new Date(post.updatedAt).toLocaleDateString()
                : 'Recently Updated'}
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-4 italic">
            As an Amazon Associate I earn from qualifying purchases.
          </p>
        </header>

        <div className="prose prose-lg max-w-none prose-headings:font-extrabold prose-headings:text-gray-900 prose-a:text-blue-600 hover:prose-a:underline prose-img:rounded-xl prose-table:border-collapse prose-th:bg-gray-100 prose-th:p-3 prose-td:p-3 prose-td:border prose-th:border">
          {renderContent(post.content || '')}
        </div>

        {/* End-of-Article Rescue Handbook Pitch */}
        <div className="mt-16 p-8 bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl shadow-xl text-center">
          <span className="inline-block bg-[#C59B43] text-[#132238] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            {HANDBOOK_CTA.badge}
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3">
            One Snapped Tab Shouldn&apos;t Ruin a $60 Miniature Kit
          </h3>
          <p className="mb-6 text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Keep <strong>The Miniature Maker&apos;s Rescue Handbook</strong> beside your cutting mat—25 step-by-step workshop fixes, 6 editorial photos, 8 custom diagrams, and printable glue, scale, and LED charts by Rashy Michaels ({HANDBOOK_CTA.price}).
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={HANDBOOK_CTA.gumroadUrl}
              target="_blank"
              rel="noopener"
              className="inline-block bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold py-4 px-8 rounded-xl shadow-md transition-transform hover:scale-105"
            >
              {HANDBOOK_CTA.footerButton}
            </a>
            <Link
              href={HANDBOOK_CTA.href}
              className="inline-block text-sm font-semibold text-amber-200 hover:text-white underline"
            >
              View Handbook Details
            </Link>
          </div>
        </div>
      </article>

      {/* Mobile-Only Sticky Bottom CTA */}
      {post.affiliateLink && (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] lg:hidden z-50 flex justify-center">
          <a
            href={cleanUrl(post.affiliateLink)}
            target="_blank"
            rel="sponsored noopener"
            className="w-full max-w-md text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-colors"
          >
            Check Current Price ↗
          </a>
        </div>
      )}
    </div>
  );
}
```[cite: 2]

---

### 2. Updated CKEditor Component (`CustomEditor.tsx`)

```tsx
"use client";

import { useEffect, useRef } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

export const HANDBOOK_EDITOR_CONFIG = {
  price: "$12",
  gumroadUrl: "https://craftsman353.gumroad.com/l/miniature-rescue-handbook",
};

// 1. Create a custom upload adapter that bridges CKEditor to your Next.js backend
class CustomUploadAdapter {
  loader: any;

  constructor(loader: any) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then(
      (file: File) =>
        new Promise((resolve, reject) => {
          const formData = new FormData();
          // Matches the field name your /api/upload route expects
          formData.append("file", file);

          fetch("/api/upload", {
            method: "POST",
            body: formData,
          })
            .then((response) => response.json())
            .then((data) => {
              if (data.url) {
                // CKEditor requires the response to have a 'default' key containing the URL
                resolve({ default: data.url });
              } else {
                reject(data.error || "Upload failed. Check your API route.");
              }
            })
            .catch((err) => {
              console.error("CKEditor upload error:", err);
              reject("Upload failed.");
            });
        })
    );
  }

  abort() {
    // Optional: Add upload cancellation logic here if needed
  }
}

// 2. Wrap it in a CKEditor plugin function
function uploadPlugin(editor: any) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader: any) => {
    return new CustomUploadAdapter(loader);
  };
}

interface CustomEditorProps {
  value: string;
  onChange: (data: string) => void;
}

export default function CustomEditor({ value, onChange }: CustomEditorProps) {
  const editorRef = useRef<any>(null);

  // Sync external state changes into CKEditor
  useEffect(() => {
    const editor = editorRef.current;
    if (editor && value !== undefined) {
      const currentData = editor.getData();
      if (value !== currentData) {
        editor.setData(value);
      }
    }
  }, [value]);

  const insertHandbookCta = () => {
    const editor = editorRef.current;
    if (!editor) return;
    const snippet = `<p><a href="${HANDBOOK_EDITOR_CONFIG.gumroadUrl}" target="_blank" rel="noopener">Get The Miniature Maker's Rescue Handbook (${HANDBOOK_EDITOR_CONFIG.price})</a></p>`;
    editor.model.change((writer: any) => {
      const viewFragment = editor.data.processor.toView(snippet);
      const modelFragment = editor.data.toModel(viewFragment);
      editor.model.insertContent(modelFragment);
    });
  };

  return (
    <div className="prose max-w-none space-y-2">
      <div className="not-prose flex items-center justify-end">
        <button
          type="button"
          onClick={insertHandbookCta}
          className="text-xs font-semibold px-3 py-1.5 rounded bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200 transition-colors"
        >
          Insert Handbook Link ({HANDBOOK_EDITOR_CONFIG.price})
        </button>
      </div>
      <CKEditor
        editor={ClassicEditor as any}
        data={value}
        config={{
          // 3. Inject our custom plugin into the CKEditor configuration
          extraPlugins: [uploadPlugin],
        }}
        onReady={(editor) => {
          editorRef.current = editor;
          if (typeof window !== "undefined") {
            (window as any).__ckEditorInstance = editor;
          }
        }}
        onChange={(_, editor) => {
          const data = editor.getData();
          onChange(data);
        }}
      />
    </div>
  );
}
```[cite: 1]
