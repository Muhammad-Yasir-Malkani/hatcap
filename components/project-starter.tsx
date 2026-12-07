"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  X,
} from "lucide-react";
import { Message, MessageContent } from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  MessageScroller,
  MessageScrollerProvider,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
} from "@/components/ui/message-scroller";

type Turn = { role: "assistant" | "user"; text: string };
const questions = [
  "First things first: what are you creating, and who is it for?",
  "What pages or sections do you imagine? For example: home, about, work, and contact.",
  "What should it feel like? Tell me about the mood, colors, or a visual reference.",
];
const initial: Turn[] = [{ role: "assistant", text: questions[0] }];

export function ProjectStarter() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [turns, setTurns] = useState<Turn[]>(initial);
  const [answers, setAnswers] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const open = () => {
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener("open-project-starter", open);
    return () => window.removeEventListener("open-project-starter", open);
  }, []);

  function reset() {
    setTurns(initial);
    setAnswers([]);
    setInput("");
    setComplete(false);
    setError("");
  }

  async function generate(values: string[]) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/project-starter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: values }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong.");
      setTurns((current) => [
        ...current,
        { role: "assistant", text: data.text },
      ]);
      setComplete(values.length === questions.length);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = input.trim();
    if (
      !value ||
      loading ||
      complete ||
      error ||
      answers.length >= questions.length
    )
      return;
    const next = [...answers, value];
    setAnswers(next);
    setInput("");
    setError("");
    setTurns((current) => [...current, { role: "user", text: value }]);
    void generate(next);
  }

  return (
    <>
      <button
        className="starter-launcher"
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Open AI project starter"
      >
        <MessageCircle size={19} />
        <span>Start an idea</span>
        <span className="starter-launcher-star" aria-hidden="true">
          ✳
        </span>
      </button>
      <dialog
        ref={dialog}
        className="starter-dialog"
        aria-labelledby="starter-title"
      >
        <div className="starter-panel">
          <header className="starter-header">
            <div>
              <span className="starter-overline">
                <span className="starter-status" /> HATCAP® / INTERACTIVE DEMO
              </span>
              <h2 id="starter-title">
                Let&apos;s make a start<span>.</span>
              </h2>
              <p>A little conversation. A big first idea.</p>
            </div>
            <button
              type="button"
              className="starter-icon-button"
              onClick={() => dialog.current?.close()}
              aria-label="Close project starter"
            >
              <X size={20} />
            </button>
          </header>
          <div className="starter-progress">
            <span>
              {complete
                ? "YOUR CONCEPT IS READY"
                : `YOUR IDEA / STEP ${Math.min(answers.length + 1, 3)} OF 3`}
            </span>
            <button type="button" onClick={reset} disabled={loading}>
              <RotateCcw size={13} /> Start over
            </button>
          </div>
          <MessageScrollerProvider>
            <MessageScroller className="starter-scroller">
              <MessageScrollerViewport>
                <MessageScrollerContent
                  className="starter-messages"
                  aria-live="polite"
                >
                  {turns.map((turn, i) => (
                    <MessageScrollerItem
                      key={i}
                      scrollAnchor={turn.role === "assistant"}
                    >
                      <Message align={turn.role === "user" ? "end" : "start"}>
                        <MessageContent>
                          <span className="starter-message-label">
                            {turn.role === "assistant" ? "HATCAP AI" : "YOU"}
                          </span>
                          <Bubble
                            variant={
                              turn.role === "assistant"
                                ? "secondary"
                                : "default"
                            }
                          >
                            <BubbleContent className="starter-bubble">
                              {turn.text}
                            </BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                  {loading && (
                    <MessageScrollerItem>
                      <p className="starter-thinking" role="status">
                        Thinking through your idea...
                      </p>
                    </MessageScrollerItem>
                  )}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
          {error && (
            <div className="starter-error" role="alert">
              {error}{" "}
              <button type="button" onClick={() => void generate(answers)}>
                Try again
              </button>
            </div>
          )}
          {complete ? (
            <div className="starter-finished">
              <p>
                This is an AI-generated starting point, not a finished website.
              </p>
              <a
                href={`mailto:hello@arqos.studio?subject=${encodeURIComponent("Let’s discuss my website idea")}&body=${encodeURIComponent(turns[turns.length - 1]?.text || "")}`}
              >
                Talk to the studio <ArrowUpRight size={16} />
              </a>
            </div>
          ) : (
            <form className="starter-form" onSubmit={submit}>
              <label className="sr-only" htmlFor="starter-input">
                Your answer
              </label>
              <textarea
                id="starter-input"
                value={input}
                maxLength={500}
                disabled={
                  loading ||
                  Boolean(error) ||
                  answers.length >= questions.length
                }
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing &&
                    event.keyCode !== 229
                  ) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder={
                  answers.length === 0
                    ? "Tell us about your idea..."
                    : "Type your answer..."
                }
                rows={2}
              />
              <button
                type="submit"
                disabled={
                  !input.trim() ||
                  loading ||
                  Boolean(error) ||
                  answers.length >= questions.length
                }
                aria-label="Send answer"
              >
                <ArrowRight size={20} />
              </button>
            </form>
          )}
          <div className="starter-footnote">
            AN EXPERIMENT IN DESIGN INTELLIGENCE <span>✳</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
