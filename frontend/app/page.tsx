"use client";

import { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { compressImage, validateImageFile } from "@/lib/imageUtils";
import { analyzePhoto } from "@/lib/api";

export default function UploadPage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<string>("");

  const handleFile = (f: File) => {
    const err = validateImageFile(f);
    if (err) { setError(err); return; }
    setError(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, []);

  const onAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      setProgress("Compressing image…");
      const { base64, mimeType } = await compressImage(file);

      setProgress("Sending to AI (this may take ~10s)…");
      const result = await analyzePhoto(base64, mimeType);

      sessionStorage.setItem("analysisResult", JSON.stringify(result));
      sessionStorage.setItem("analysisPhoto", preview!);
      router.push("/result");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unexpected error occurred.");
      setLoading(false);
      setProgress("");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
      style={{ background: "linear-gradient(160deg, #FAF7F2 0%, #EDE8DF 60%, #F5F0E8 100%)" }}>

      {/* Header */}
      <div className="text-center mb-10 max-w-xl">
        <div className="inline-flex items-center gap-2 bg-white/70 border border-[#D9CFC0] rounded-full px-4 py-1.5 text-xs font-medium text-[#5C3D1E] mb-4 shadow-sm">
          <span>✦</span> AI-Powered Personal Style Analysis
        </div>
        <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-[#2C1A0E] leading-tight mb-3">
          Discover Your<br />
          <span className="text-[#4A6741]">Perfect Style</span>
        </h1>
        <p className="text-[#8B7355] text-base leading-relaxed">
          Upload a clear front-facing selfie. Our AI analyzes your skin, facial features,
          ideal hairstyles, eyewear, and personal color palette in seconds.
        </p>
      </div>

      {/* Upload Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-[#EDE8DF] p-8">

        {/* Dropzone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 overflow-hidden
            ${dragging ? "border-[#4A6741] bg-green-50" : "border-[#D9CFC0] bg-[#FAF7F2] hover:border-[#4A6741] hover:bg-[#F5F0E8]"}
            ${preview ? "h-72" : "h-56"}`}
        >
          {preview ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
                <svg className="w-8 h-8 text-white mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <span className="text-white text-sm font-medium">Change Photo</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 text-center px-6">
              <div className="w-14 h-14 rounded-full bg-[#EDE8DF] flex items-center justify-center">
                <svg className="w-7 h-7 text-[#8B7355]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16v-4m0 0V8m0 4H8m4 0h4M5 20h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v11a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-[#2C1A0E] font-semibold text-sm">Drop your selfie here</p>
                <p className="text-[#8B7355] text-xs mt-1">or click to browse · JPEG, PNG, WebP · max 15 MB</p>
              </div>
            </div>
          )}
        </div>

        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp"
          className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />

        {/* Error */}
        {error && (
          <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
            </svg>
            {error}
          </div>
        )}

        {/* Progress */}
        {loading && (
          <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-[#F5F0E8] border border-[#D9CFC0]">
            <div className="w-4 h-4 border-2 border-[#4A6741] border-t-transparent rounded-full animate-spin shrink-0" />
            <span className="text-[#5C3D1E] text-sm font-medium">{progress}</span>
          </div>
        )}

        {/* Analyze Button */}
        <button
          onClick={onAnalyze}
          disabled={!file || loading}
          id="analyze-btn"
          className={`mt-5 w-full py-3.5 rounded-2xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2
            ${file && !loading
              ? "bg-[#4A6741] text-white hover:bg-[#2D4A27] shadow-md hover:shadow-lg active:scale-[0.98]"
              : "bg-[#EDE8DF] text-[#8B7355] cursor-not-allowed"}`}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Analyzing…
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.347.347A3.75 3.75 0 0112 17.25a3.75 3.75 0 01-2.546-1.003l-.347-.347z" />
              </svg>
              Analyze My Style
            </>
          )}
        </button>

        {/* Tips */}
        <div className="mt-5 grid grid-cols-3 gap-2">
          {["Face fully visible", "Good lighting", "Front-facing angle"].map((tip) => (
            <div key={tip} className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF]">
              <svg className="w-4 h-4 text-[#4A6741]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
              <span className="text-[#5C3D1E] text-[10px] font-medium text-center leading-tight">{tip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy note */}
      <p className="mt-6 text-xs text-[#8B7355] text-center max-w-xs leading-relaxed">
        🔒 Your photo is processed once and never stored. Results are for style guidance only — not medical advice.
      </p>
    </main>
  );
}
