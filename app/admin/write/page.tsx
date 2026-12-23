"use client";

import { marked } from "marked";
import { useState, useEffect, Suspense, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  doc,
  getDoc,
  setDoc,
  getDocs,
  deleteDoc,
  collection,
} from "firebase/firestore";
import { db } from "@/app/lib/firebase";

const CustomEditor = dynamic(() => import("@/components/CustomEditor"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[400px] flex items-center justify-center bg-gray-50 border border-gray-200 rounded-lg animate-pulse">
      Loading Editor...
    </div>
  ),
});

const BLOG_CATEGORIES = ["Buying Guides", "Tutorials", "Tools"];
const REVIEW_CATEGORIES = ["Book Nooks", "Dollhouses", "Metal Models"];

// =========================================================================
// UNIVERSAL HANDBOOK SETTINGS ($12 & GUMROAD LINK)
// =========================================================================
const HANDBOOK_CONFIG = {
  price: "$12",
  gumroadUrl: "https://craftsman353.gumroad.com/l/miniature-rescue-handbook",
  badge: "Illustrated Edition v2 • Rescue Handbook ($12)",
  defaultButton: "Get the Handbook ($12) ↗",
};

interface PostSummary {
  id: string;
  col: "blog" | "reviews";
  title: string;
  slug: string;
  type: string;
  category: string;
  status: string;
  updatedAt: string;
}

// Decodes escaped HTML entities (&lt;p&gt; -> <p>) for clean studio previewing
function decodeHtmlEntities(str: string): string {
  let decoded = str;
  for (let i = 0; i < 2; i++) {
    decoded = decoded
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, "&");
  }
  return decoded;
}

// Strips HTML tags and whitespace if CKEditor auto-linked a URL inside a shortcode
function cleanUrl(rawUrl?: string): string {
  if (!rawUrl) return "#";
  const stripped = rawUrl.replace(/<[^>]+>/g, "").trim();
  if (!stripped) return "#";
  return stripped;
}

// Live Studio Renderer so you can see Dual Buttons, Handbook Boxes, Amazon Cards, Trust Badges, and Bounty Buttons in real-time
function renderStudioPreview(rawContent: string) {
  if (!rawContent) return null;
  const decodedContent = decodeHtmlEntities(rawContent);
  const cleanContent = decodedContent.replace(
    /<p>\s*(\[[\s\S]*?\]|ADVERTISEMENT)\s*<\/p>/gi,
    "$1"
  );

  const parts = cleanContent.split(
    /(\[WINNER_BOX[\s\S]*?\]|\[QUICK_PICK[\s\S]*?\]|\[AMAZON_CARD[\s\S]*?\]|\[TRUST_BADGE[\s\S]*?\]|\[BOUNTY_BUTTON[\s\S]*?\]|\[GUMROAD_BOX[\s\S]*?\]|\[IMAGE[\s\S]*?\]|ADVERTISEMENT)/g
  );

  return parts.map((part, index) => {
    if (!part) return null;

    if (part === "ADVERTISEMENT") {
      return (
        <div
          key={index}
          className="my-6 w-full min-h-[120px] bg-gray-50 flex items-center justify-center text-gray-400 text-xs border border-dashed border-gray-300 rounded-lg"
        >
          Advertisement Placeholder
        </div>
      );
    }

    if (part.startsWith("[TRUST_BADGE")) {
      const [rawType, meta] = part
        .replace(/^\[TRUST_BADGE\s*\|\|\s*/i, "")
        .replace(/\]$/, "")
        .split(/\s*\|\|\s*/);
      const badgeType =
        (rawType || "BUILT").trim().toUpperCase() === "RESEARCHED"
          ? "RESEARCHED"
          : "BUILT";
      const isBuilt = badgeType === "BUILT";

      return (
        <div key={index} className="my-4 inline-flex flex-wrap items-center gap-2">
          <a
            href="/how-we-test#labels"
            target="_blank"
            rel="noopener"
            className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-bold tracking-wide transition-opacity hover:opacity-80 ${
              isBuilt
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-amber-50 border-amber-200 text-amber-800"
            }`}
          >
            {badgeType}
          </a>
          {meta && <span className="text-xs text-gray-600">{meta}</span>}
        </div>
      );
    }

    if (part.startsWith("[WINNER_BOX")) {
      const [title, text] = part
        .replace(/^\[WINNER_BOX\s*\|\|\s*/i, "")
        .replace(/\]$/, "")
        .split(/\s*\|\|\s*/);
      return (
        <div
          key={index}
          className="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg shadow-xs"
        >
          <h4 className="text-amber-800 font-bold text-base mb-1">
            🏆 {title || "The Short Answer"}
          </h4>
          <p className="text-amber-900 text-sm leading-relaxed m-0">{text || ""}</p>
        </div>
      );
    }

    if (part.startsWith("[QUICK_PICK")) {
      const [name, desc, rawLink1, rawLink2, promo] = part
        .replace(/^\[QUICK_PICK\s*\|\|\s*/i, "")
        .replace(/\]$/, "")
        .split(/\s*\|\|\s*/);
      const link1 = cleanUrl(rawLink1);
      const link2 = rawLink2 ? cleanUrl(rawLink2) : "";
      const isDual = !!link2 && link2 !== "#";

      return (
        <div
          key={index}
          className="my-8 border-2 border-blue-600 rounded-xl p-6 bg-white shadow-sm relative mt-10"
        >
          <span className="absolute -top-3.5 left-6 bg-blue-600 text-white px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Top Pick
          </span>
          <h3 className="text-lg font-bold text-gray-900 mb-2">{name || "Top Pick"}</h3>
          <p className="text-gray-700 text-sm mb-5">{desc || ""}</p>

          <div className="flex flex-col sm:flex-row gap-3">
            {isDual ? (
              <>
                <a
                  href={link1}
                  target="_blank"
                  rel="sponsored noopener"
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl flex flex-col items-center justify-center shadow-xs"
                >
                  <span className="text-sm">Buy Direct from Rolife ↗</span>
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
                  className="flex-1 text-center bg-orange-500 hover:bg-orange-600 text-gray-900 font-bold py-3 px-4 rounded-xl flex flex-col items-center justify-center shadow-xs"
                >
                  <span className="text-sm">Buy on Amazon ↗</span>
                  <span className="text-xs text-orange-950 mt-0.5 opacity-80">
                    Prime Fast Shipping
                  </span>
                </a>
              </>
            ) : (
              <a
                href={link1}
                target="_blank"
                rel="sponsored noopener"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-lg text-sm"
              >
                Check Price on Amazon ↗
              </a>
            )}
          </div>
        </div>
      );
    }

    if (part.startsWith("[AMAZON_CARD")) {
      const [title, badge, rawImg, rawLink1, rawLink2, promo] = part
        .replace(/^\[AMAZON_CARD\s*\|\|\s*/i, "")
        .replace(/\]$/, "")
        .split(/\s*\|\|\s*/);
      const img = cleanUrl(rawImg);
      const link1 = cleanUrl(rawLink1);
      const link2 = rawLink2 ? cleanUrl(rawLink2) : "";
      const isDual = !!link2 && link2 !== "#";

      return (
        <div
          key={index}
          className="my-6 flex flex-col md:flex-row gap-5 p-5 border border-gray-200 rounded-xl bg-white shadow-xs"
        >
          <div className="w-full md:w-1/3 flex justify-center items-center relative">
            {badge && badge !== "none" && (
              <span className="absolute top-0 left-0 bg-orange-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-br-lg rounded-tl-lg">
                {badge}
              </span>
            )}
            {img && img !== "#" && (
              <img
                src={img}
                alt={title || "Product"}
                className="max-h-36 object-contain"
              />
            )}
          </div>
          <div className="w-full md:w-2/3 flex flex-col justify-center">
            <h3 className="text-base font-bold text-gray-900 mb-3">{title || ""}</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              {isDual ? (
                <>
                  <a
                    href={link1}
                    target="_blank"
                    rel="sponsored noopener"
                    className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-lg text-sm flex flex-col items-center justify-center"
                  >
                    <span>Buy Direct from Rolife ↗</span>
                    {promo && (
                      <span className="text-[11px] text-amber-200 mt-0.5 font-extrabold">
                        Promo Code: {promo}
                      </span>
                    )}
                  </a>
                  <a
                    href={link2}
                    target="_blank"
                    rel="sponsored noopener"
                    className="flex-1 text-center bg-orange-400 hover:bg-orange-500 text-gray-900 font-bold py-2.5 px-4 rounded-lg text-sm flex flex-col items-center justify-center"
                  >
                    <span>View on Amazon ↗</span>
                    <span className="text-[11px] text-orange-950 mt-0.5 opacity-80">
                      Prime Shipping
                    </span>
                  </a>
                </>
              ) : (
                <a
                  href={link1}
                  target="_blank"
                  rel="sponsored noopener"
                  className="w-full md:w-auto text-center bg-orange-400 hover:bg-orange-500 text-gray-900 font-bold py-2.5 px-5 rounded-lg text-sm"
                >
                  View on Amazon ↗
                </a>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (part.startsWith("[BOUNTY_BUTTON")) {
      const [cta, rawLink1, rawLink2, promo] = part
        .replace(/^\[BOUNTY_BUTTON\s*\|\|\s*/i, "")
        .replace(/\]$/, "")
        .split(/\s*\|\|\s*/);
      const link1 = cleanUrl(rawLink1);
      const link2 = rawLink2 ? cleanUrl(rawLink2) : "";
      const isDual = !!link2 && link2 !== "#";

      return (
        <div key={index} className="my-6 flex flex-col sm:flex-row gap-3 justify-center">
          {isDual ? (
            <>
              <a
                href={link1}
                target="_blank"
                rel="sponsored noopener"
                className="w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-xs flex flex-col items-center"
              >
                <span className="text-sm">{cta || "Buy Direct from Rolife ↗"}</span>
                {promo && (
                  <span className="text-xs text-amber-200 mt-0.5 font-extrabold">
                    Code: {promo}
                  </span>
                )}
              </a>
              <a
                href={link2}
                target="_blank"
                rel="sponsored noopener"
                className="w-full sm:w-auto text-center bg-orange-500 hover:bg-orange-600 text-gray-900 font-bold py-3 px-6 rounded-xl shadow-xs flex flex-col items-center"
              >
                <span className="text-sm">Buy on Amazon ↗</span>
                <span className="text-xs text-orange-950 mt-0.5 opacity-80">
                  Prime Shipping
                </span>
              </a>
            </>
          ) : (
            <a
              href={link1}
              target="_blank"
              rel="sponsored noopener"
              className="inline-block w-full md:w-auto text-center bg-orange-400 hover:bg-orange-500 text-gray-900 font-bold py-2.5 px-6 rounded-lg text-sm"
            >
              {cta || "Check Price ↗"}
            </a>
          )}
        </div>
      );
    }

    if (part.startsWith("[GUMROAD_BOX")) {
      const [headline, body, btnText] = part
        .replace(/^\[GUMROAD_BOX\s*\|\|\s*/i, "")
        .replace(/\]$/, "")
        .split(/\s*\|\|\s*/);
      return (
        <div
          key={index}
          className="my-6 p-6 bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl shadow-md"
        >
          <span className="inline-block bg-[#C59B43] text-[#132238] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
            {HANDBOOK_CONFIG.badge}
          </span>
          <h3 className="text-lg font-extrabold text-white mt-2 mb-1">
            {headline || `Save Your Next Build Before Glue Dries (${HANDBOOK_CONFIG.price})`}
          </h3>
          <p className="text-slate-200 text-xs leading-relaxed mb-4">
            {body ||
              `Get 25 numbered workshop fixes, 6 editorial photos, 8 custom diagrams, and printable glue, scale, and LED charts in The Miniature Maker's Rescue Handbook for ${HANDBOOK_CONFIG.price}.`}
          </p>
          <a
            href={HANDBOOK_CONFIG.gumroadUrl}
            target="_blank"
            rel="noopener"
            className="inline-block bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold py-2.5 px-5 rounded-xl text-xs transition-colors"
          >
            {btnText || HANDBOOK_CONFIG.defaultButton}
          </a>
        </div>
      );
    }

    if (part.startsWith("[IMAGE")) {
      const [rawSrc, caption] = part
        .replace(/^\[IMAGE\s*\|\|\s*/i, "")
        .replace(/\]$/, "")
        .split(/\s*\|\|\s*/);
      const src = cleanUrl(rawSrc);
      return (
        <figure key={index} className="my-6">
          <img
            src={src}
            alt={caption || "Miniature build photo"}
            className="w-full max-h-72 rounded-xl object-cover border border-gray-200"
          />
          {caption && (
            <figcaption className="mt-1.5 text-center text-xs text-gray-500 italic">
              {caption}
            </figcaption>
          )}
        </figure>
      );
    }

    if (part.trim() === "") return null;

    return (
      <div
        key={index}
        className="prose prose-sm max-w-none text-gray-800"
        dangerouslySetInnerHTML={{ __html: part }}
      />
    );
  });
}

function EditorForm() {
  const searchParams = useSearchParams();
  const initialEditId = searchParams.get("edit");
  const initialEditCol =
    (searchParams.get("col") as "blog" | "reviews") || "reviews";

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sidebar & Workspace States
  const [allPosts, setAllPosts] = useState<PostSummary[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTab, setFilterTab] = useState<
    "all" | "published" | "draft" | "blog" | "reviews"
  >("all");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showLivePreview, setShowLivePreview] = useState(true);
  const [shortcodeNotice, setShortcodeNotice] = useState<string | null>(null);

  // Interactive Shortcode Builders
  const [activeBuilder, setActiveBuilder] = useState<
    "none" | "amazon" | "trust" | "bounty" | "image"
  >("none");
  const [amzTitle, setAmzTitle] = useState("");
  const [amzBadge, setAmzBadge] = useState("Best Overall");
  const [amzImage, setAmzImage] = useState("");
  const [amzRolifeUrl, setAmzRolifeUrl] = useState("");
  const [amzAmazonUrl, setAmzAmazonUrl] = useState("");
  const [amzPromo, setAmzPromo] = useState("");

  // Trust Badge Builder State
  const [trustType, setTrustType] = useState<"BUILT" | "RESEARCHED">("BUILT");
  const [trustMeta, setTrustMeta] = useState("");

  const [bountyCta, setBountyCta] = useState("Buy Direct from Rolife ↗");
  const [bountyRolifeUrl, setBountyRolifeUrl] = useState("");
  const [bountyAmazonUrl, setBountyAmazonUrl] = useState("");
  const [bountyPromo, setBountyPromo] = useState("");

  const [imgSrc, setImgSrc] = useState("");
  const [imgCaption, setImgCaption] = useState("");

  // Active Document Tracking (null = brand new unsaved post)
  const [activeId, setActiveId] = useState<string | null>(initialEditId);
  const [activeCol, setActiveCol] = useState<"blog" | "reviews">(
    initialEditCol
  );

  // Form States
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [type, setType] = useState("Product Review");
  const [category, setCategory] = useState(REVIEW_CATEGORIES[0]);
  const [coverImage, setCoverImage] = useState("");
  const [content, setContent] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [affiliateLink, setAffiliateLink] = useState("");
  const [status, setStatus] = useState("draft");

  // UI Feedback States
  const [isFetchingDoc, setIsFetchingDoc] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  // Fetch all posts from both collections for the left sidebar
  const fetchAllPosts = useCallback(async () => {
    setIsLoadingList(true);
    try {
      const [blogSnap, reviewSnap] = await Promise.all([
        getDocs(collection(db, "blog")),
        getDocs(collection(db, "reviews")),
      ]);

      const list: PostSummary[] = [];

      blogSnap.forEach((d) => {
        const data = d.data();
        list.push({
          id: d.id,
          col: "blog",
          title: data.title || "Untitled Post",
          slug: data.slug || "",
          type: data.type || "Blog Post",
          category: data.category || "Buying Guides",
          status: data.status || "draft",
          updatedAt: data.updatedAt || data.createdAt || "",
        });
      });

      reviewSnap.forEach((d) => {
        const data = d.data();
        list.push({
          id: d.id,
          col: "reviews",
          title: data.title || "Untitled Review",
          slug: data.slug || "",
          type: data.type || "Product Review",
          category: data.category || "Book Nooks",
          status: data.status || "draft",
          updatedAt: data.updatedAt || data.createdAt || "",
        });
      });

      list.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
      setAllPosts(list);
    } catch (err) {
      console.error("Error loading sidebar posts:", err);
    } finally {
      setIsLoadingList(false);
    }
  }, []);

  useEffect(() => {
    fetchAllPosts();
  }, [fetchAllPosts]);

  // Load a specific post into the editor without leaving the page
  const loadPostIntoEditor = useCallback(
    async (id: string, col: "blog" | "reviews") => {
      setIsFetchingDoc(true);
      setSaveBanner(null);
      try {
        const docRef = doc(db, col, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setActiveId(id);
          setActiveCol(col);
          setTitle(data.title || "");
          setSlug(data.slug || "");
          const docType =
            data.type || (col === "blog" ? "Blog Post" : "Product Review");
          setType(docType);
          setCategory(
            data.category ||
              (docType === "Blog Post"
                ? BLOG_CATEGORIES[0]
                : REVIEW_CATEGORIES[0])
          );
          setCoverImage(data.coverImage || "");
          setSeoTitle(data.seoTitle || "");
          setMetaDescription(data.metaDescription || "");
          setAffiliateLink(data.affiliateLink || "");
          setStatus(data.status || "draft");

          const rawContent = decodeHtmlEntities(data.content || "");
          const hasHtmlTags =
            /<(?:p|h[1-6]|ul|ol|li|figure|table|div|strong|em|a)\b/i.test(
              rawContent
            );
          const formattedContent = hasHtmlTags
            ? rawContent
            : ((await marked.parse(rawContent)) as string);

          setContent(formattedContent);

          window.history.replaceState(
            null,
            "",
            `/admin/write?edit=${id}&col=${col}`
          );
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      } finally {
        setIsFetchingDoc(false);
      }
    },
    []
  );

  useEffect(() => {
    if (initialEditId) {
      loadPostIntoEditor(initialEditId, initialEditCol);
    }
  }, [initialEditId, initialEditCol, loadPostIntoEditor]);

  const handleCreateNew = () => {
    setActiveId(null);
    setActiveCol("reviews");
    setTitle("");
    setSlug("");
    setType("Product Review");
    setCategory(REVIEW_CATEGORIES[0]);
    setCoverImage("");
    setContent("");
    setSeoTitle("");
    setMetaDescription("");
    setAffiliateLink("");
    setStatus("draft");
    setSaveBanner(null);
    setActiveBuilder("none");
    window.history.replaceState(null, "", "/admin/write");
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!activeId) {
      setSlug(
        newTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      );
    }
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newType = e.target.value;
    setType(newType);
    setCategory(
      newType === "Blog Post" ? BLOG_CATEGORIES[0] : REVIEW_CATEGORIES[0]
    );
  };

  const uploadImageFile = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);
    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.url) return data.url;
      alert("Upload failed.");
      return null;
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload error.");
      return null;
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImageFile(file);
    if (url) setCoverImage(url);
  };

  // Insert custom shortcodes at CKEditor cursor (or bottom of editor) AND copy to clipboard
  const insertShortcode = (shortcode: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shortcode).catch(() => {});
    }

    const ckInstance =
      typeof window !== "undefined" ? (window as any).__ckEditorInstance : null;

    if (ckInstance) {
      try {
        const currentData = ckInstance.getData() || "";
        const nextData = `${currentData}<p>${shortcode}</p>`;
        ckInstance.setData(nextData);
        setContent(nextData);
      } catch {
        setContent((prev) => `${prev}\n<p>${shortcode}</p>\n`);
      }
    } else {
      setContent((prev) => `${prev}\n<p>${shortcode}</p>\n`);
    }

    setShortcodeNotice(
      "✓ Shortcode inserted & copied to clipboard (Ctrl+V to paste anywhere)!"
    );
    setTimeout(() => setShortcodeNotice(null), 4000);
  };

  const buildAmazonShortcode = () => {
    const parts = [
      "[AMAZON_CARD",
      amzTitle.trim() || "Kit Title",
      amzBadge.trim() || "Top Pick",
      amzImage.trim() || "https://",
      amzRolifeUrl.trim() || "https://rolifeonline.com",
    ];
    if (amzAmazonUrl.trim()) {
      parts.push(amzAmazonUrl.trim());
      if (amzPromo.trim()) parts.push(amzPromo.trim());
    } else if (amzPromo.trim()) {
      parts.push("");
      parts.push(amzPromo.trim());
    }
    return `${parts.join(" || ")}]`;
  };

  const buildTrustShortcode = () => {
    const parts = ["[TRUST_BADGE", trustType];
    if (trustMeta.trim()) parts.push(trustMeta.trim());
    return `${parts.join(" || ")}]`;
  };

  const buildBountyShortcode = () => {
    const parts = [
      "[BOUNTY_BUTTON",
      bountyCta.trim() || "Buy Direct from Rolife ↗",
      bountyRolifeUrl.trim() || "https://rolifeonline.com",
    ];
    if (bountyAmazonUrl.trim()) {
      parts.push(bountyAmazonUrl.trim());
      if (bountyPromo.trim()) parts.push(bountyPromo.trim());
    } else if (bountyPromo.trim()) {
      parts.push("");
      parts.push(bountyPromo.trim());
    }
    return `${parts.join(" || ")}]`;
  };

  const buildImageShortcode = () =>
    `[IMAGE || ${imgSrc.trim() || "https://"} || ${imgCaption.trim() || "Miniature build photo"}]`;

  const executeSave = async (targetStatus: "draft" | "published") => {
    if (!title || !slug || !content) {
      alert("Please provide at least a title, slug, and content.");
      return;
    }

    setIsSaving(true);
    setSaveBanner(null);

    try {
      const desiredCollection: "blog" | "reviews" =
        type === "Blog Post" ? "blog" : "reviews";

      const isNewDoc = !activeId;
      const isCollectionChanged = activeId && activeCol !== desiredCollection;

      const docRef = activeId
        ? doc(db, desiredCollection, activeId)
        : doc(collection(db, desiredCollection));

      const nowIso = new Date().toISOString();

      await setDoc(
        docRef,
        {
          title,
          slug,
          type,
          category,
          coverImage,
          seoTitle,
          metaDescription,
          affiliateLink,
          content,
          status: targetStatus,
          updatedAt: nowIso,
          ...(isNewDoc ? { createdAt: nowIso } : {}),
        },
        { merge: true }
      );

      if (isCollectionChanged && activeId) {
        await deleteDoc(doc(db, activeCol, activeId));
      }

      setActiveId(docRef.id);
      setActiveCol(desiredCollection);
      setStatus(targetStatus);
      window.history.replaceState(
        null,
        "",
        `/admin/write?edit=${docRef.id}&col=${desiredCollection}`
      );

      const timeStr = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setSaveBanner(
        targetStatus === "published"
          ? `✓ Published live at ${timeStr}`
          : `✓ Draft saved at ${timeStr}`
      );

      fetchAllPosts();
    } catch (error) {
      console.error("Error saving document:", error);
      alert("Failed to save post.");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreview = () => {
    if (!slug) {
      alert("Please enter a slug first to preview.");
      return;
    }
    const targetCol = activeId
      ? activeCol
      : type === "Blog Post"
      ? "blog"
      : "reviews";
    window.open(`/preview?slug=${slug}&col=${targetCol}`, "_blank");
  };

  const filteredPosts = allPosts.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (filterTab === "published") return p.status === "published";
    if (filterTab === "draft") return p.status !== "published";
    if (filterTab === "blog") return p.col === "blog";
    if (filterTab === "reviews") return p.col === "reviews";
    return true;
  });

  const activeCategories =
    type === "Blog Post" ? BLOG_CATEGORIES : REVIEW_CATEGORIES;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* LEFT SIDEBAR: PERSISTENT ARTICLE DRAWER */}
      <aside
        className={`${
          sidebarOpen ? "w-80 border-r" : "w-0 overflow-hidden"
        } bg-white border-gray-200 flex-shrink-0 flex flex-col transition-all duration-200 sticky top-0 h-screen`}
      >
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between gap-2">
          <span className="font-extrabold text-gray-900 text-sm tracking-tight">
            📚 All Articles ({allPosts.length})
          </span>
          <button
            onClick={handleCreateNew}
            className="bg-green-700 hover:bg-green-800 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm transition cursor-pointer"
          >
            + New Post
          </button>
        </div>

        <div className="p-3 border-b border-gray-100">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title or slug..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-green-700 outline-none"
          />
          <div className="flex flex-wrap gap-1 mt-2">
            {(["all", "published", "draft", "blog", "reviews"] as const).map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setFilterTab(tab)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold capitalize transition cursor-pointer ${
                    filterTab === tab
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
          {isLoadingList ? (
            <div className="p-6 text-center text-xs text-gray-400 animate-pulse">
              Loading articles from Firestore...
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="p-6 text-center text-xs text-gray-400">
              No matching articles found.
            </div>
          ) : (
            filteredPosts.map((post) => {
              const isSelected = post.id === activeId;
              return (
                <button
                  key={`${post.col}-${post.id}`}
                  onClick={() => loadPostIntoEditor(post.id, post.col)}
                  className={`w-full text-left p-3.5 transition hover:bg-gray-50 flex flex-col gap-1 cursor-pointer ${
                    isSelected
                      ? "bg-green-50/80 border-l-4 border-green-700"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        post.status === "published"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {post.status}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {post.col === "blog" ? "Blog" : "Review"} • {post.category}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-gray-900 line-clamp-2 leading-snug mt-0.5">
                    {post.title}
                  </p>
                  <p className="text-[11px] text-gray-400 font-mono truncate">
                    /{post.slug}
                  </p>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* RIGHT WORKSPACE: MAIN EDITOR */}
      <main className="flex-1 min-w-0 pb-20">
        {/* Sticky Action Header */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              title="Toggle Article Drawer"
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-100 text-gray-700 text-xs font-bold cursor-pointer"
            >
              {sidebarOpen ? "◀ Hide List" : "▶ All Posts"}
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">
                  {activeId ? "Editing Article" : "New Unsaved Article"}
                </h1>
                <span
                  className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    status === "published"
                      ? "bg-green-100 text-green-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {status}
                </span>
              </div>
              {saveBanner && (
                <p className="text-xs text-green-700 font-bold mt-0.5">
                  {saveBanner}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {slug && status === "published" && (
              <a
                href={`/blog/${slug}`}
                target="_blank"
                rel="sponsored noopener"
                className="bg-blue-50 text-blue-700 border border-blue-200 px-3.5 py-2 rounded-lg font-bold hover:bg-blue-100 transition text-xs"
              >
                View Live ↗
              </a>
            )}
            <button
              type="button"
              onClick={() => setShowLivePreview((prev) => !prev)}
              className="bg-gray-100 text-gray-800 border border-gray-200 px-3.5 py-2 rounded-lg font-bold hover:bg-gray-200 transition text-xs cursor-pointer"
            >
              {showLivePreview ? "Hide Studio Preview" : "Show Studio Preview"}
            </button>
            <button
              onClick={handlePreview}
              className="bg-gray-200 text-gray-800 px-3.5 py-2 rounded-lg font-bold hover:bg-gray-300 transition text-xs cursor-pointer"
            >
              Preview
            </button>
            <button
              onClick={() => executeSave("draft")}
              disabled={isSaving}
              className="bg-amber-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-amber-700 transition text-xs shadow-xs disabled:opacity-50 cursor-pointer"
            >
              {isSaving ? "Saving..." : "Save Draft"}
            </button>
            <button
              onClick={() => executeSave("published")}
              disabled={isSaving}
              className="bg-green-700 text-white px-5 py-2 rounded-lg font-bold hover:bg-green-800 transition text-xs shadow-xs disabled:opacity-50 cursor-pointer"
            >
              {isSaving
                ? "Saving..."
                : activeId && status === "published"
                ? "Update Live Post"
                : "Publish Live"}
            </button>
          </div>
        </div>

        {/* Main Form Body */}
        <div className="max-w-5xl mx-auto py-8 px-6">
          {isFetchingDoc ? (
            <div className="py-24 text-center text-gray-500 font-medium animate-pulse">
              Loading article into studio...
            </div>
          ) : (
            <div className="space-y-6 bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
              {/* Title & Slug */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-xs font-bold uppercase text-gray-600">
                    Article Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="e.g., Best Rolife Book Nook Kits for Adults (2027 Buying Guide)"
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-green-700 outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase text-gray-600">
                    Slug
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="best-rolife-book-nook-kits"
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm font-mono focus:ring-2 focus:ring-green-700 outline-none"
                  />
                </div>
              </div>

              {/* Type, Category & Affiliate Link */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase text-gray-600">
                    Content Type
                  </label>
                  <select
                    value={type}
                    onChange={handleTypeChange}
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:ring-2 focus:ring-green-700 outline-none"
                  >
                    <option value="Product Review">Product Review</option>
                    <option value="Blog Post">Blog Post</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase text-gray-600">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:ring-2 focus:ring-green-700 outline-none"
                  >
                    {activeCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase text-gray-600">
                    Primary Affiliate Link
                  </label>
                  <input
                    type="url"
                    value={affiliateLink}
                    onChange={(e) => setAffiliateLink(e.target.value)}
                    placeholder="https://..."
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-green-700 outline-none"
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-gray-600">
                  Cover Image URL or Upload
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 border border-gray-300 rounded-lg px-3.5 py-2 text-sm focus:ring-2 focus:ring-green-700 outline-none"
                  />
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCoverUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Upload Cover
                  </button>
                </div>
              </div>

              {/* SEO Metadata (Placed above the editor for quick access) */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-gray-800">
                  🔍 Google SERP &amp; SEO Metadata
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-gray-600">
                      <span>SEO Title</span>
                      <span
                        className={
                          (seoTitle || title).length > 60
                            ? "text-amber-600"
                            : "text-gray-400"
                        }
                      >
                        {(seoTitle || title).length} / 60
                      </span>
                    </div>
                    <input
                      type="text"
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      placeholder="Custom search engine title"
                      className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2 text-sm focus:ring-2 focus:ring-green-700 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-gray-600">
                      <span>Meta Description</span>
                      <span
                        className={
                          metaDescription.length > 160
                            ? "text-amber-600"
                            : "text-gray-400"
                        }
                      >
                        {metaDescription.length} / 160
                      </span>
                    </div>
                    <input
                      type="text"
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      placeholder="Concise summary for search snippets"
                      className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2 text-sm focus:ring-2 focus:ring-green-700 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Shortcode Helpers + Builders */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <p className="text-xs font-bold uppercase text-gray-500">
                  Quick Shortcodes &amp; Cards
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      insertShortcode(
                        "[WINNER_BOX || Top Pick || Explain why this model wins in 1-2 sentences.]"
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold cursor-pointer"
                  >
                    + Winner Box
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertShortcode(
                        "[QUICK_PICK || Kit Name || Short build summary || https://rolife-link || https://amazon-link || CODE]"
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-bold cursor-pointer"
                  >
                    + Quick Pick
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveBuilder(
                        activeBuilder === "amazon" ? "none" : "amazon"
                      )
                    }
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                      activeBuilder === "amazon"
                        ? "bg-orange-500 text-white border-orange-600"
                        : "bg-orange-50 hover:bg-orange-100 text-orange-950 border-orange-300"
                    }`}
                  >
                    🛒 + Amazon Card
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveBuilder(
                        activeBuilder === "trust" ? "none" : "trust"
                      )
                    }
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                      activeBuilder === "trust"
                        ? "bg-emerald-700 text-white border-emerald-800"
                        : "bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-300"
                    }`}
                  >
                    🏷️ + Trust Badge
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveBuilder(
                        activeBuilder === "bounty" ? "none" : "bounty"
                      )
                    }
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                      activeBuilder === "bounty"
                        ? "bg-indigo-600 text-white border-indigo-700"
                        : "bg-indigo-50 hover:bg-indigo-100 text-indigo-950 border-indigo-300"
                    }`}
                  >
                    🎯 + Bounty Card
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveBuilder(
                        activeBuilder === "image" ? "none" : "image"
                      )
                    }
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                      activeBuilder === "image"
                        ? "bg-emerald-700 text-white border-emerald-800"
                        : "bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border-emerald-300"
                    }`}
                  >
                    🖼️ + Image Block
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertShortcode(
                        `[GUMROAD_BOX || Save Your Next Build Before Glue Dries (${HANDBOOK_CONFIG.price}) || Get 25 numbered workshop fixes, 6 editorial photos, 8 custom diagrams, and printable glue, scale, and LED charts in The Miniature Maker's Rescue Handbook for ${HANDBOOK_CONFIG.price}. || ${HANDBOOK_CONFIG.defaultButton}]`
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-[#132238] hover:bg-[#1e3352] text-[#f3d078] border border-[#C59B43] text-xs font-bold cursor-pointer"
                  >
                    + Rescue Handbook Box ({HANDBOOK_CONFIG.price})
                  </button>
                  <button
                    type="button"
                    onClick={() => insertShortcode("ADVERTISEMENT")}
                    className="px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 text-xs font-bold cursor-pointer"
                  >
                    + Ad Slot
                  </button>
                </div>

                {/* TRUST BADGE BUILDER */}
                {activeBuilder === "trust" && (
                  <div className="bg-emerald-50/70 border border-emerald-300 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase text-emerald-950">
                        🏷️ Insert Trust Badge (Links to /how-we-test#labels)
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveBuilder("none")}
                        className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
                      >
                        ✕ Close
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <select
                        value={trustType}
                        onChange={(e) =>
                          setTrustType(
                            e.target.value as "BUILT" | "RESEARCHED"
                          )
                        }
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs font-semibold"
                      >
                        <option value="BUILT">BUILT (Hands-on build)</option>
                        <option value="RESEARCHED">
                          RESEARCHED (Specs only)
                        </option>
                      </select>
                      <input
                        type="text"
                        value={trustMeta}
                        onChange={(e) => setTrustMeta(e.target.value)}
                        placeholder={
                          trustType === "BUILT"
                            ? "e.g., My build: 14 hrs"
                            : "e.g., Source: Robotime official specs"
                        }
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs md:col-span-2"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="text-[11px] bg-white border border-emerald-200 text-emerald-900 px-2 py-1 rounded">
                        {buildTrustShortcode()}
                      </code>
                      <button
                        type="button"
                        onClick={() => {
                          insertShortcode(buildTrustShortcode());
                          setTrustMeta("");
                          setActiveBuilder("none");
                        }}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        + Insert Trust Badge
                      </button>
                    </div>
                  </div>
                )}

                {/* AMAZON CARD BUILDER */}
                {activeBuilder === "amazon" && (
                  <div className="bg-orange-50/70 border border-orange-300 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase text-orange-950">
                        🛒 Build Amazon / Dual-Affiliate Card
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveBuilder("none")}
                        className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
                      >
                        ✕ Close
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={amzTitle}
                        onChange={(e) => setAmzTitle(e.target.value)}
                        placeholder="Product title"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={amzBadge}
                        onChange={(e) => setAmzBadge(e.target.value)}
                        placeholder="Badge (e.g., Best Overall)"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={amzImage}
                          onChange={(e) => setAmzImage(e.target.value)}
                          placeholder="Image URL"
                          className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                        />
                        <label className="cursor-pointer bg-gray-900 text-white px-2.5 py-2 rounded-lg text-[11px] font-bold flex items-center">
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const url = await uploadImageFile(file);
                              if (url) setAmzImage(url);
                            }}
                          />
                        </label>
                      </div>
                      <input
                        type="text"
                        value={amzRolifeUrl}
                        onChange={(e) => setAmzRolifeUrl(e.target.value)}
                        placeholder="Rolife / Direct link"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={amzAmazonUrl}
                        onChange={(e) => setAmzAmazonUrl(e.target.value)}
                        placeholder="Amazon link (optional)"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={amzPromo}
                        onChange={(e) => setAmzPromo(e.target.value)}
                        placeholder="Promo code (optional)"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          insertShortcode(buildAmazonShortcode());
                          setActiveBuilder("none");
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        + Insert Amazon Card
                      </button>
                    </div>
                  </div>
                )}

                {/* BOUNTY CARD BUILDER */}
                {activeBuilder === "bounty" && (
                  <div className="bg-indigo-50/70 border border-indigo-300 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase text-indigo-950">
                        🎯 Build Bounty CTA Button Card
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveBuilder("none")}
                        className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
                      >
                        ✕ Close
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <input
                        type="text"
                        value={bountyCta}
                        onChange={(e) => setBountyCta(e.target.value)}
                        placeholder="CTA label"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={bountyRolifeUrl}
                        onChange={(e) => setBountyRolifeUrl(e.target.value)}
                        placeholder="Rolife / Direct link"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={bountyAmazonUrl}
                        onChange={(e) => setBountyAmazonUrl(e.target.value)}
                        placeholder="Amazon link (optional)"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={bountyPromo}
                        onChange={(e) => setBountyPromo(e.target.value)}
                        placeholder="Promo code (optional)"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          insertShortcode(buildBountyShortcode());
                          setActiveBuilder("none");
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        + Insert Bounty Card
                      </button>
                    </div>
                  </div>
                )}

                {/* IMAGE BLOCK BUILDER */}
                {activeBuilder === "image" && (
                  <div className="bg-emerald-50/70 border border-emerald-300 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase text-emerald-950">
                        🖼️ Build Inline Image Shortcode
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveBuilder("none")}
                        className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
                      >
                        ✕ Close
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="flex gap-1.5 md:col-span-1">
                        <input
                          type="text"
                          value={imgSrc}
                          onChange={(e) => setImgSrc(e.target.value)}
                          placeholder="WebP / Image URL"
                          className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs"
                        />
                        <label className="cursor-pointer bg-gray-900 text-white px-2.5 py-2 rounded-lg text-[11px] font-bold flex items-center">
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const url = await uploadImageFile(file);
                              if (url) setImgSrc(url);
                            }}
                          />
                        </label>
                      </div>
                      <input
                        type="text"
                        value={imgCaption}
                        onChange={(e) => setImgCaption(e.target.value)}
                        placeholder="Alt / Caption text"
                        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs md:col-span-2"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          insertShortcode(buildImageShortcode());
                          setActiveBuilder("none");
                        }}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        + Insert Image Block
                      </button>
                    </div>
                  </div>
                )}

                {shortcodeNotice && (
                  <p className="text-xs font-semibold text-green-700">
                    {shortcodeNotice}
                  </p>
                )}
              </div>

              {/* CKEditor */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-gray-600">
                  Body Content
                </label>
                <CustomEditor value={content} onChange={setContent} />
              </div>

              {/* Live Studio Preview */}
              {showLivePreview && (
                <div className="pt-6 border-t border-gray-200">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-4">
                    Live Shortcode &amp; Content Preview
                  </h2>
                  <div className="p-6 rounded-xl bg-gray-50 border border-gray-200 space-y-4">
                    {renderStudioPreview(content)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function WritePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-500 text-sm">
          Loading Studio...
        </div>
      }
    >
      <EditorForm />
    </Suspense>
  );
}
