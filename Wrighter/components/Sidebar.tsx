import { useState } from "react";
import {
  FileText,
  Music2,
  Plus,
  Search,
  ChevronRight,
  MoreHorizontal,
  File,
} from "lucide-react";

interface Section {
  id: string;
  title: string;
  content: string;
}

interface Note {
  id: string;
  title: string;
  sections: Section[];
  createdAt?: number;
}

interface SidebarProps {
  content: Note[];
  selected: Note;
  setSelect: React.Dispatch<React.SetStateAction<Note>>;
}

const Sidebar = ({ content, selected, setSelect }: SidebarProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredContent = content.filter((note) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return "Just now";
    const date = new Date(timestamp);
    const now = Date.now();
    const diff = now - timestamp;

    if (diff < 60000) return "Just now";
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="flex flex-col h-screen w-64 
      bg-gradient-to-b from-slate-800/80 to-gray-900/90 
      border-r border-pink-400/30 backdrop-blur-xl shadow-lg">
      {/* Header */}
      <div className="px-4 py-4 border-b border-pink-400/30">
        <div className="fsdjfslex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-800 via-fuchsia-400 to-indigo-500 rounded-lg flex items-center justify-center shadow-md">
              <Music2 className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-sm font-semibold text-white/90">Notes</h2>
          </div>
          <button className="p-1.5 hover:bg-pink-500/20 rounded-lg transition-all active:scale-95">
            <Plus className="w-4 h-4 text-pink-300" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-pink-300/80" />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm 
              bg-white/20 backdrop-blur-md border border-white/10 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-pink-400/40 focus:border-pink-400/40
              placeholder:text-slate-300 text-white transition-all"
          />
        </div>
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto px-2 py-3 scrollbar-thin scrollbar-thumb-pink-400/40 scrollbar-track-transparent">
        {filteredContent.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-12 h-12 bg-pink-400/10 rounded-full flex items-center justify-center mb-3">
              <FileText className="w-6 h-6 text-pink-300" />
            </div>
            <p className="text-sm text-slate-300 font-medium">No notes found</p>
            <p className="text-xs text-slate-400 mt-1">
              {searchTerm ? "Try a different search" : "Create your first note"}
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {filteredContent.map((data) => {
              const isSelected = selected.id === data.id;
              const isHovered = hoveredId === data.id;

              return (
                <div
                  key={data.id}
                  onClick={() => setSelect(data)}
                  onMouseEnter={() => setHoveredId(data.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`
                    group relative px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200
                    ${
                      isSelected
                        ? "bg-gradient-to-r from-pink-500/10 to-gray-600/10 border border-pink-300/30 shadow-sm"
                        : "hover:bg-white/10 border border-transparent"
                    }
                    active:scale-[0.98]
                  `}
                >
                  {/* Selection Indicator */}
                  {isSelected && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 
                      bg-gradient-to-b from-pink-400 to-fuchsia-500 rounded-r-full" />
                  )}

                  <div className="flex items-start gap-2.5">
                    {/* Icon */}
                    <div
                      className={`
                      mt-0.5 w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 transition-all
                      ${
                        isSelected
                          ? "bg-gradient-to-br from-pink-400 to-fuchsia-500 shadow-sm"
                          : "bg-slate-700/50"
                      }
                    `}
                    >
                      <File
                        className={`w-3.5 h-3.5 ${
                          isSelected ? "text-white" : "text-slate-300"
                        }`}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`
                          text-sm font-medium truncate transition-colors
                          ${isSelected ? "text-white" : "text-slate-200"}
                        `}
                        >
                          {data.title}
                        </h3>
                        {isHovered && !isSelected && (
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        )}
                      </div>

                      {/* Metadata */}
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400">
                          {formatDate(data.createdAt)}
                        </span>
                        {data.sections[0]?.content && (
                          <>
                            <span className="text-slate-500">•</span>
                            <span className="text-xs text-slate-400 truncate">
                              {data.sections[0].content.slice(0, 30)}...
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* More Options */}
                    {isHovered && (
                      <button
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-pink-400/20 rounded transition-all"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <MoreHorizontal className="w-4 h-4 text-pink-300" />
                      </button>
                    )}
                  </div>

                  {/* Hover Effect */}
                  {isHovered && !isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-50 pointer-events-none" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-pink-400/30 
        bg-gradient-to-r from-slate-800/80 to-gray-900/80 backdrop-blur-md">
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span className="font-medium">
            {content.length} {content.length === 1 ? "note" : "notes"}
          </span>
          <div className="flex items-center gap-1 text-pink-300">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
            <span>Synced</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
