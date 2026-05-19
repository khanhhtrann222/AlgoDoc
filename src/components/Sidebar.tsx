import React, { useMemo } from 'react';
import { useAppStore } from '../store';
import { ChevronDown, ChevronRight, Hash, FolderTree } from 'lucide-react';
import { cn } from '../lib/utils'; // if you want to use clsx

interface GroupNode {
  name: string;
  count: number;
  open: boolean;
  children: Record<string, GroupNode>;
}

export function Sidebar() {
  const { problems, selectedGroup, setSelectedGroup } = useAppStore();

  const { groups, tags } = useMemo(() => {
    const rootNodes: Record<string, GroupNode> = {};
    const allTags: Record<string, number> = {};

    problems.forEach(p => {
      // Tags
      p.tags.forEach(t => {
        allTags[t] = (allTags[t] || 0) + 1;
      });

      // Groups (tree structure: e.g. "HSG9/Đắk Lắk")
      p.groups.forEach(g => {
        // Just flat split for simplicity or if they use slashes
        const parts = g.split('/');
        let currentLevel = rootNodes;
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i].trim();
          if (!currentLevel[part]) {
            currentLevel[part] = { name: part, count: 0, open: true, children: {} };
          }
          currentLevel[part].count++;
          currentLevel = currentLevel[part].children;
        }
      });
    });

    return { groups: rootNodes, tags: allTags };
    // We update on problems change
  }, [problems]);

  // Recursively render tree
  const renderTree = (nodes: Record<string, GroupNode>, pathPrefix = '') => {
    return Object.values(nodes).map(node => {
      const fullPath = pathPrefix ? `${pathPrefix}/${node.name}` : node.name;
      const isSelected = selectedGroup === fullPath;
      const hasChildren = Object.keys(node.children).length > 0;
      
      return (
        <div key={fullPath} className="ml-2">
          <div 
            className={cn(
              "flex items-center py-1 px-2 text-[13px] cursor-pointer rounded hover:bg-gray-100 dark:bg-[#313244] border-l-2",
              isSelected ? "text-[#004b91] dark:text-[#89b4fa] font-medium border-[#004b91] dark:border-[#89b4fa] bg-blue-50/50 dark:bg-[#89b4fa]/10" : "text-gray-700 dark:text-[#bac2de] border-transparent"
            )}
            onClick={() => setSelectedGroup(isSelected ? null : fullPath)}  
          >
            {hasChildren ? <ChevronDown className="w-3 h-3 mr-1" /> : <FolderTree className="w-3 h-3 mr-1 text-gray-400" />}
            <span className="truncate flex-1">{node.name}</span>
            <span className="text-[11px] text-gray-400 bg-gray-100 dark:bg-[#313244] px-1.5 rounded">{node.count}</span>
          </div>
          {hasChildren && node.open && (
            <div className="pl-2 border-l border-gray-100 dark:border-[#181825] ml-1.5">
              {renderTree(node.children, fullPath)}
            </div>
          )}
        </div>
      )
    });
  };

  return (
    <aside className="w-64 flex-shrink-0 pt-6 pr-6 hidden lg:block sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
      <div className="mb-8">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center">
          <FolderTree className="h-3 w-3 mr-1" /> Categories
        </h3>
        <div className="-ml-2">
          {renderTree(groups)}
        </div>
      </div>

      <div>
         <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center">
            <Hash className="h-3 w-3 mr-1" /> Tags
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(tags).map(([tag, count]) => (
            <button
              key={tag}
              onClick={() => setSelectedGroup(`tag:${tag}`)}
              className={cn(
                "inline-flex items-center px-2 py-0.5 rounded border text-[12px] font-mono",
                selectedGroup === `tag:${tag}`
                  ? "bg-[#004b91] dark:bg-[#89b4fa] dark:text-[#11111b] border-[#004b91] dark:border-[#89b4fa] text-white" 
                  : "bg-white dark:bg-[#1e1e2e] border-gray-200 dark:border-[#313244] text-gray-600 dark:text-[#bac2de] hover:border-gray-300 dark:border-[#45475a]"
              )}
            >
              {tag} <span className="ml-1 opacity-60">{count}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
