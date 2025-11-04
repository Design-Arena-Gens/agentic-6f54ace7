"use client";

import type { BookBlueprint } from "@/lib/bookSchema";

export function BookPreview({ book }: { book: BookBlueprint | null }) {
  if (!book) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold mb-1">Blueprint preview</h2>
        <p className="text-slate-300 mb-4">
          Generate a blueprint to unlock a fully structured manuscript outline, image prompts, and export-ready payloads.
        </p>
        <ul className="text-slate-300 list-disc pl-5 space-y-2">
          <li>Front matter with title page, preface, acknowledgements.</li>
          <li>Sequenced chapters with section-level guidance.</li>
          <li>Optional interludes, case studies, and visuals.</li>
          <li>Back matter including appendices, glossary, index, and author bio.</li>
        </ul>
      </div>
    );
  }

  return (
    <div className="card overflow-y-auto max-h-[85vh]">
      <h2 className="text-2xl font-semibold mb-2">{book.metadata.title}</h2>
      {book.metadata.subtitle && <p className="text-lg text-slate-300 mb-2">{book.metadata.subtitle}</p>}
      <p className="text-sm text-slate-400 mb-4">By {book.metadata.authorName}</p>

      <section className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Positioning</h3>
        <dl>
          <dt>Genre</dt>
          <dd>{book.metadata.genre}</dd>
          <dt>Audience</dt>
          <dd>{book.metadata.targetAudience}</dd>
          <dt>Persona</dt>
          <dd>{book.metadata.personaDescription}</dd>
          <dt>Voice</dt>
          <dd>{book.metadata.voice}</dd>
          <dt>Word goal</dt>
          <dd>
            {book.metadata.wordGoal.toLocaleString()} words (~{book.metadata.estimatedPageCount} pages)
          </dd>
        </dl>
      </section>

      <section className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Front matter</h3>
        {book.frontMatter.preface && (
          <div className="mb-4">
            <h4 className="font-semibold">Preface</h4>
            <p className="text-slate-300 whitespace-pre-line">{book.frontMatter.preface}</p>
          </div>
        )}
        {book.frontMatter.acknowledgements && (
          <div className="mb-4">
            <h4 className="font-semibold">Acknowledgements</h4>
            <p className="text-slate-300 whitespace-pre-line">{book.frontMatter.acknowledgements}</p>
          </div>
        )}
        {book.frontMatter.dedication && (
          <div className="mb-4">
            <h4 className="font-semibold">Dedication</h4>
            <p className="text-slate-300 whitespace-pre-line">{book.frontMatter.dedication}</p>
          </div>
        )}

        <div>
          <h4 className="font-semibold">Table of contents</h4>
          <ol className="list-decimal pl-5 text-slate-300">
            {book.frontMatter.tableOfContents.map((item) => (
              <li key={item.targetId}>{item.label}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Introduction</h3>
        <p className="text-slate-300 whitespace-pre-line">{book.introduction}</p>
      </section>

      <section className="mb-6 space-y-6">
        {book.chapters.map((chapter, index) => (
          <article key={chapter.id} className="border border-slate-700 rounded-lg p-4">
            <header className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold">
                {index + 1}. {chapter.title}
              </h3>
              <span className="text-sm text-slate-400">{chapter.wordGoal.toLocaleString()} words</span>
            </header>
            <p className="text-slate-300 mb-3 whitespace-pre-line">{chapter.summary}</p>
            <div className="space-y-4">
              {chapter.sections.map((section) => (
                <div key={section.id}>
                  <h4 className="font-semibold">{section.heading}</h4>
                  <p className="text-slate-300 whitespace-pre-line">{section.body}</p>
                  {section.imagePrompt && (
                    <p className="text-xs text-amber-300 mt-1">Image prompt: {section.imagePrompt}</p>
                  )}
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      {book.interludes && book.interludes.length > 0 && (
        <section className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Interludes & Case Studies</h3>
          <div className="space-y-4">
            {book.interludes.map((interlude) => (
              <article key={interlude.id} className="border border-slate-800 rounded-lg p-4">
                <h4 className="font-semibold">{interlude.title}</h4>
                <p className="text-slate-300 whitespace-pre-line">{interlude.body}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Back matter</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold">Conclusion</h4>
            <p className="text-slate-300 whitespace-pre-line">{book.backMatter.conclusion}</p>
          </div>
          {book.backMatter.appendix && (
            <div>
              <h4 className="font-semibold">Appendix</h4>
              <ul className="list-disc pl-5 text-slate-300 space-y-2">
                {book.backMatter.appendix.map((entry) => (
                  <li key={entry.id}>
                    <span className="font-semibold">{entry.title}:</span> {entry.content}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {book.backMatter.glossary && (
            <div>
              <h4 className="font-semibold">Glossary</h4>
              <ul className="list-disc pl-5 text-slate-300 space-y-1">
                {book.backMatter.glossary.map((term) => (
                  <li key={term.term}>
                    <span className="font-semibold">{term.term}</span>: {term.definition}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {book.backMatter.references && (
            <div>
              <h4 className="font-semibold">References</h4>
              <ul className="list-decimal pl-5 text-slate-300 space-y-1">
                {book.backMatter.references.map((item, idx) => (
                  <li key={`${idx}-${item}`}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {book.backMatter.index && (
            <div>
              <h4 className="font-semibold">Index</h4>
              <ul className="list-disc pl-5 text-slate-300 space-y-1">
                {book.backMatter.index.map((entry) => (
                  <li key={entry.entry}>
                    {entry.entry}
                    {entry.pageHint ? ` — ${entry.pageHint}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {book.backMatter.aboutAuthor && (
            <div>
              <h4 className="font-semibold">About the author</h4>
              <p className="text-slate-300 whitespace-pre-line">{book.backMatter.aboutAuthor}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
