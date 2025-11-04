"use client";

import type { FormEvent } from "react";
import { type BookConfig } from "@/lib/bookSchema";

type Props = {
  config: BookConfig;
  onChange: (config: BookConfig) => void;
  onGenerate: () => Promise<void>;
  isGenerating: boolean;
};

export function BookForm({ config, onChange, onGenerate, isGenerating }: Props) {
  const update = <K extends keyof BookConfig>(key: K, value: BookConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onGenerate();
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1 className="text-3xl font-bold mb-2">Agentic Book Studio</h1>
      <p className="text-slate-300 mb-6">
        Configure your manuscript blueprint. Generate a full book outline with Gemini, export to Google Docs, and spin up an n8n automation with one click.
      </p>

      <fieldset>
        <legend>Identity</legend>
        <label className="field-label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          value={config.title}
          onChange={(event) => update("title", event.target.value)}
          required
        />

        <label className="field-label" htmlFor="subtitle">
          Subtitle
        </label>
        <input
          id="subtitle"
          name="subtitle"
          value={config.subtitle ?? ""}
          onChange={(event) => update("subtitle", event.target.value)}
        />

        <label className="field-label" htmlFor="authorName">
          Author name
        </label>
        <input
          id="authorName"
          name="authorName"
          value={config.authorName}
          onChange={(event) => update("authorName", event.target.value)}
          required
        />
      </fieldset>

      <fieldset>
        <legend>Audience & Positioning</legend>
        <label className="field-label" htmlFor="targetAudience">
          Target audience
        </label>
        <textarea
          id="targetAudience"
          name="targetAudience"
          value={config.targetAudience}
          onChange={(event) => update("targetAudience", event.target.value)}
          required
        />

        <label className="field-label" htmlFor="personaDescription">
          Reader persona description
        </label>
        <textarea
          id="personaDescription"
          name="personaDescription"
          value={config.personaDescription}
          onChange={(event) => update("personaDescription", event.target.value)}
          required
        />

        <label className="field-label" htmlFor="voice">
          Voice & tone
        </label>
        <input
          id="voice"
          name="voice"
          value={config.voice}
          onChange={(event) => update("voice", event.target.value)}
          required
        />

        <label className="field-label" htmlFor="genre">
          Genre / domain
        </label>
        <input
          id="genre"
          name="genre"
          value={config.genre}
          onChange={(event) => update("genre", event.target.value)}
          required
        />

        <label className="field-label" htmlFor="bookType">
          Book type
        </label>
        <select
          id="bookType"
          name="bookType"
          value={config.bookType}
          onChange={(event) => update("bookType", event.target.value as BookConfig["bookType"])}
        >
          <option value="short-handbook">Short handbook / playbook</option>
          <option value="non-fiction">Non-fiction guide</option>
          <option value="novel">Fiction / novel</option>
        </select>
      </fieldset>

      <fieldset>
        <legend>Structure</legend>
        <label className="field-label" htmlFor="chapters">
          Chapter count
        </label>
        <input
          id="chapters"
          name="chapters"
          type="number"
          min={4}
          max={24}
          value={config.chapters}
          onChange={(event) => update("chapters", Number(event.target.value))}
        />

        <label className="field-label" htmlFor="wordGoal">
          Word goal
        </label>
        <input
          id="wordGoal"
          name="wordGoal"
          type="number"
          min={5000}
          max={120000}
          step={1000}
          value={config.wordGoal}
          onChange={(event) => update("wordGoal", Number(event.target.value))}
        />

        <div className="grid grid-2">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.includeInterludes}
              onChange={(event) => update("includeInterludes", event.target.checked)}
            />
            Include case studies / interludes
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.includeImages}
              onChange={(event) => update("includeImages", event.target.checked)}
            />
            Generate image prompts
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.includePreface}
              onChange={(event) => update("includePreface", event.target.checked)}
            />
            Preface / foreword
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.includeAcknowledgements}
              onChange={(event) => update("includeAcknowledgements", event.target.checked)}
            />
            Acknowledgements
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.includeAppendix}
              onChange={(event) => update("includeAppendix", event.target.checked)}
            />
            Appendix / resources
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.includeGlossary}
              onChange={(event) => update("includeGlossary", event.target.checked)}
            />
            Glossary of terms
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.includeIndex}
              onChange={(event) => update("includeIndex", event.target.checked)}
            />
            Index (non-fiction)
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Additional context</legend>
        <textarea
          placeholder="Key takeaways, proprietary frameworks, success stories, formatting expectations, etc."
          value={config.additionalContext ?? ""}
          onChange={(event) => update("additionalContext", event.target.value)}
        />
      </fieldset>

      <button className="btn btn-primary w-full" type="submit" disabled={isGenerating}>
        {isGenerating ? "Generating…" : "Generate full book blueprint"}
      </button>
    </form>
  );
}
