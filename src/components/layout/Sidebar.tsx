import { Link, useLocation } from 'react-router-dom';
import { Sparkles, MessageSquare, Settings, Compass, Plus, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  conversations: { id: string; title: string; updatedAt: Date }[];
  activeId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
}

export function Sidebar({
  isOpen,
  onToggle,
  conversations,
  activeId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
}: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Sparkles },
    { path: '/chat', label: 'Chat', icon: MessageSquare },
    { path: '/explore', label: 'Explore', icon: Compass },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-ink-950 border-r border-ink-800 flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isOpen ? 'lg:w-64' : 'lg:w-0 lg:border-r-0 lg:overflow-hidden'}`}
      >
        <div className="flex items-center justify-between px-4 h-14 border-b border-ink-800">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <span className="font-serif text-lg text-ink-100">Aether</span>
          </Link>
          <button
            onClick={onToggle}
            className="p-1.5 rounded-md text-ink-500 hover:text-ink-300 hover:bg-ink-800 transition-colors lg:hidden"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3">
          <button
            onClick={onNewChat}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New chat
          </button>
        </div>

        <nav className="px-3 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-ink-800 text-ink-100'
                    : 'text-ink-400 hover:text-ink-200 hover:bg-ink-850'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          <div className="text-xs text-ink-500 uppercase tracking-wider px-3 mb-2">Recent</div>
          {conversations.length === 0 ? (
            <div className="px-3 py-4 text-sm text-ink-500">No conversations yet</div>
          ) : (
            <div className="space-y-0.5">
              {conversations.map(conv => (
                <div
                  key={conv.id}
                  className={`group flex items-center gap-2 px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors ${
                    activeId === conv.id && location.pathname === '/chat'
                      ? 'bg-ink-800 text-ink-100'
                      : 'text-ink-400 hover:text-ink-200 hover:bg-ink-850'
                  }`}
                  onClick={() => onSelectConversation(conv.id)}
                >
                  <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-50" />
                  <span className="truncate flex-1">{conv.title}</span>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      onDeleteConversation(conv.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-ink-700 text-ink-500 hover:text-ink-300 transition-opacity"
                  >
                    <PanelLeftClose className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {!isOpen && (
          <button
            onClick={onToggle}
            className="hidden lg:flex absolute top-4 -right-3 p-1.5 rounded-md bg-ink-800 border border-ink-700 text-ink-400 hover:text-ink-200 hover:bg-ink-700 transition-colors"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}
      </aside>
    </>
  );
}
