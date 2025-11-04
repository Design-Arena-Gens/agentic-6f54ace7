"use client";

import { useState } from "react";
import { BookForm } from "./components/BookForm";
import { BookPreview } from "./components/BookPreview";
import { JsonPanel } from "./components/JsonPanel";
import type { BookBlueprint, BookConfig } from "@/lib/bookSchema";
import type { N8nWorkflow } from "@/lib/n8nWorkflow";

const DEFAULT_CONFIG: BookConfig = {
  title: "Agentic Growth OS",
  subtitle: "Launch, scale, and automate a knowledge business with AI copilots",
  authorName: "Your Name",
  targetAudience: "Solo founders and creators building digital products and community-powered programs",
  personaDescription: "Bootstrapped operators who value systems thinking, automation, and practical playbooks",
  voice: "Clear, energising, evidence-backed, with a dash of playful wit",
  genre: "Non-fiction / Growth Strategy",
  bookType: "short-handbook",
  chapters: 8,
  includeInterludes: true,
  includeImages: true,
  includePreface: true,
  includeAcknowledgements: true,
  includeAppendix: true,
  includeGlossary: true,
  includeIndex: false,
  wordGoal: 28000,
  additionalContext:
    "The book should emphasise actionable roadmaps, automation recipes, and real creator case studies. Spotlight the collaboration between human operators and AI agents across content, delivery, and retention."
};

export default function Page() {
  const [config, setConfig] = useState<BookConfig>(DEFAULT_CONFIG);
  const [book, setBook] = useState<BookBlueprint | null>(null);
  const [workflow, setWorkflow] = useState<N8nWorkflow | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isWorkflowLoading, setIsWorkflowLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] = useState<Record<string, string> | null>(null);

  const handleGenerate = async () => {
    setError(null);
    setIsGenerating(true);
    setExportResult(null);
    setWorkflow(null);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ config })
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message ?? "Failed to generate book blueprint");
      }

      const data = (await response.json()) as { book: BookBlueprint };
      setBook(data.book);
    } catch (generateError) {
      setError((generateError as Error).message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleWorkflow = async () => {
    if (!book) {
      setError("Generate the book blueprint first.");
      return;
    }

    setError(null);
    setIsWorkflowLoading(true);
    try {
      const response = await fetch("/api/workflow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ config })
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message ?? "Failed to create workflow");
      }

      const data = (await response.json()) as { workflow: N8nWorkflow };
      setWorkflow(data.workflow);
    } catch (workflowError) {
      setError((workflowError as Error).message);
    } finally {
      setIsWorkflowLoading(false);
    }
  };

  const handleExport = async () => {
    if (!book) {
      setError("Generate the book blueprint first.");
      return;
    }

    setError(null);
    setIsExporting(true);
    try {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ book })
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message ?? "Failed to export Google Doc");
      }

      const data = (await response.json()) as { document: Record<string, string> };
      setExportResult(data.document);
    } catch (exportError) {
      setError((exportError as Error).message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="grid grid-2 items-start gap-6">
      <BookForm config={config} onChange={setConfig} onGenerate={handleGenerate} isGenerating={isGenerating} />

      <div className="grid gap-6">
        {error && (
          <div className="card border border-rose-500 bg-rose-950/20 text-rose-200">
            <strong>Error:</strong> {error}
          </div>
        )}

        <BookPreview book={book} />

        <div className="card flex flex-col gap-3">
          <h3 className="text-lg font-semibold">Automation actions</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <button className="btn btn-secondary" type="button" onClick={handleWorkflow} disabled={isWorkflowLoading || !book}>
              {isWorkflowLoading ? "Building workflow…" : "Create n8n workflow"}
            </button>
            <button className="btn btn-secondary" type="button" onClick={handleExport} disabled={isExporting || !book}>
              {isExporting ? "Exporting…" : "Export to Google Docs"}
            </button>
          </div>
          {exportResult && (
            <div className="text-sm bg-slate-900/80 border border-slate-700 rounded-lg p-3">
              <p className="font-semibold mb-1">Google Doc ready</p>
              {exportResult.webViewLink && (
                <p>
                  <a href={exportResult.webViewLink} target="_blank" rel="noreferrer">
                    Open document
                  </a>
                </p>
              )}
              <p className="text-slate-400">Document ID: {exportResult.documentId}</p>
            </div>
          )}
        </div>

        {book && <JsonPanel title="Book JSON" data={book} />}
        {workflow && <JsonPanel title="n8n Workflow JSON" data={workflow} />}
      </div>
    </div>
  );
}
