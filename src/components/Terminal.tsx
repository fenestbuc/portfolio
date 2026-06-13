"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@ai-sdk/react";
import posthog from "posthog-js";

export default function TerminalUI() {
  const [isOpen, setIsOpen] = useState(false);
  // @ts-ignore
  const { messages, append } = useChat();
  const [input, setInput] = useState("");
  const [isMuted, setIsMuted] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        if (!isOpen) {
          posthog.capture('terminal_opened', { method: 'shortcut_cmd_k' });
        }
      }
      if (e.key === "`") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        if (!isOpen) {
          posthog.capture('terminal_opened', { method: 'shortcut_backtick' });
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Voice synthesis effect
  useEffect(() => {
    if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    
    const lastMsg = messages[messages.length - 1];
    if (lastMsg && lastMsg.role === 'assistant') {
      window.speechSynthesis.cancel(); // Stop current speech
      // @ts-ignore
      const utterance = new SpeechSynthesisUtterance(lastMsg.content || '');
      utterance.rate = 1.1;
      utterance.pitch = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  }, [messages, isMuted]);

  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      append({
        id: "init",
        role: "assistant",
        content: "Hermes OS v3.0 AI Module initialized.\nAsk me anything about Vaibhav's work, experience, or thesis.",
      });
    }
  }, [isOpen, messages.length, append]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    posthog.capture('ai_query_sent', { length: input.length });
    append({ role: "user", content: input });
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 right-6 w-96 h-96 bg-neutral-950 border border-neutral-800 rounded-lg shadow-2xl flex flex-col overflow-hidden z-50 font-mono text-xs"
        >
          <div className="flex items-center justify-between px-4 py-2 bg-neutral-900 border-b border-neutral-800">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={() => setIsOpen(false)} />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  posthog.capture('voice_toggled', { muted: !isMuted });
                  setIsMuted(!isMuted);
                }} 
                className={`text-xs ${isMuted ? 'text-neutral-600' : 'text-green-500'} hover:text-white transition-colors`}
              >
                {isMuted ? 'UNMUTE' : 'VOICE ON'}
              </button>
              <span className="text-neutral-500 font-medium">hermes-ai</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 text-neutral-300 whitespace-pre-wrap space-y-3">
            {messages.map((m: any, i) => (
              <div key={i} className={m.role === 'user' ? 'text-green-400' : 'text-neutral-300'}>
                {m.role === 'user' ? '> ' : ''}{m.content}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form onSubmit={onSubmit} className="flex px-4 py-3 bg-neutral-900 border-t border-neutral-800">
            <span className="text-green-500 mr-2">guest@hermes:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-neutral-200"
              spellCheck={false}
              autoComplete="off"
            />
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}