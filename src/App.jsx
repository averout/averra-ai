import { useState } from "react";
import { motion } from "framer-motion";
import {
  Copy,
  RefreshCw,
  Sparkles,
  User,
  Lightbulb,
  FileText,
  MessageSquare,
} from "lucide-react";

const tools = [
  { id: "bio", label: "Bio Generator", icon: User },
  { id: "idea", label: "Idea Generator", icon: Lightbulb },
  { id: "readme", label: "README Generator", icon: FileText },
  { id: "caption", label: "Caption Generator", icon: MessageSquare },
];

export default function AverraAI() {
  const [active, setActive] = useState("bio");
  const [output, setOutput] = useState("");

  const [form, setForm] = useState({
    name: "",
    role: "",
    focus: "",
  });

  function generate() {
    if (active === "bio") {
      setOutput(
        `${form.name || "Someone"} | ${form.role || "Developer"} 🚀\n\n` +
          `Building ${form.focus || "cool stuff"}.\n` +
          `Learning by doing and shipping projects.`
      );
    }

    if (active === "idea") {
      setOutput(
        `Build a ${form.focus || "web"} app that solves a real problem.\n` +
          `Add AI features and make it look premium.`
      );
    }

    if (active === "readme") {
      setOutput(
        `# ${form.name || "Project"}\n\n` +
          `This project helps with ${form.focus || "something useful"}.\n\n` +
          `Built with React and modern tools.`
      );
    }

    if (active === "caption") {
      setOutput(
        `Working on ${form.focus || "something cool"} 👀\n` +
          `More coming soon.`
      );
    }
  }

  function copy() {
    navigator.clipboard.writeText(output);
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#ede9ff_0%,#f5f2ff_40%,#ffffff_100%)] p-6 text-slate-900">
      <div className="mx-auto grid max-w-6xl grid-cols-[260px_1fr] gap-6">

        {/* Sidebar */}
        <div className="rounded-[28px] border border-white/60 bg-white/60 p-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(120,90,255,0.12)]">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-purple-400 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Averra AI</h1>
              <p className="text-xs text-slate-500">small tools</p>
            </div>
          </div>

          <div className="space-y-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isActive = active === tool.id;

              return (
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  key={tool.id}
                  onClick={() => setActive(tool.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-purple-500 to-purple-400 text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tool.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Main */}
        <div className="rounded-[28px] border border-white/60 bg-white/60 p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(120,90,255,0.12)]">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold tracking-tight">
              {tools.find((t) => t.id === active)?.label}
            </h2>
            <p className="text-sm text-slate-500">Generate content instantly</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* Inputs */}
            <div className="space-y-4">
              {["name", "role", "focus"].map((field) => (
                <input
                  key={field}
                  placeholder={field}
                  value={form[field]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-sm shadow-inner backdrop-blur outline-none focus:ring-2 focus:ring-purple-400"
                />
              ))}

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={generate}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-purple-400 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-purple-200"
              >
                <Sparkles className="h-4 w-4" /> Generate
              </motion.button>
            </div>

            {/* Output */}
            <div className="rounded-[24px] border border-white/60 bg-white/70 p-5 shadow-inner backdrop-blur">
              <p className="mb-2 text-xs text-slate-400">Generated result</p>

              <pre className="min-h-[120px] whitespace-pre-wrap text-sm text-slate-700">
                {output || "Your result will appear here..."}
              </pre>

              <div className="mt-5 flex gap-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={copy}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-purple-400 px-4 py-2 text-sm text-white shadow"
                >
                  <Copy className="h-4 w-4" /> Copy
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={generate}
                  className="flex items-center gap-2 rounded-xl bg-slate-200 px-4 py-2 text-sm text-slate-700"
                >
                  <RefreshCw className="h-4 w-4" /> Regenerate
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
