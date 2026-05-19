import React, { useMemo } from 'react';
import { useAppStore } from '../store';
import Fuse from 'fuse.js';
import { Problem } from '../types';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock } from 'lucide-react';

export function HomePage() {
  const { problems, searchQuery, selectedGroup } = useAppStore();

  const filteredProblems = useMemo(() => {
    let result = problems;

    // Filter by group or tag
    if (selectedGroup) {
      if (selectedGroup.startsWith('tag:')) {
        const tag = selectedGroup.replace('tag:', '');
        result = result.filter(p => p.tags.includes(tag));
      } else {
        result = result.filter(p => p.groups.some(g => g.startsWith(selectedGroup)));
      }
    }

    // Filter by search
    if (searchQuery.trim()) {
      const fuse = new Fuse(result, {
        keys: ['title', 'tags', 'groups'],
        threshold: 0.3,
      });
      result = fuse.search(searchQuery).map(res => res.item);
    }

    return result.sort((a, b) => b.createdAt - a.createdAt); // Newest first
  }, [problems, searchQuery, selectedGroup]);

  return (
    <div className="flex-1 py-6">
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#313244] pb-4 mb-6">
        <h1 className="text-xl font-semibold text-[#111] dark:text-[#cdd6f4]">
          {selectedGroup ? (
             selectedGroup.startsWith('tag:') ? (
               <span>Tag: <span className="font-mono text-[#004b91] dark:text-[#89b4fa]">{selectedGroup.replace('tag:', '')}</span></span>
             ) : (
                <span>Folder: <span className="text-[#004b91] dark:text-[#89b4fa]">{selectedGroup}</span></span>
             )
          ) : 'All Problems'}
        </h1>
        <span className="text-sm text-gray-500 dark:text-[#a6adc8]">{filteredProblems.length} problems</span>
      </div>

      <div className="bg-white dark:bg-[#1e1e2e] border border-gray-200 dark:border-[#313244] overflow-hidden shadow-sm">
        {filteredProblems.length > 0 ? (
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#f2f2f2] dark:bg-[#1e1e2e] border-b border-gray-200 dark:border-[#313244] uppercase text-xs font-semibold text-gray-600 dark:text-[#bac2de]">
              <tr>
                <th className="px-4 py-3 w-3/5">Problem</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3 lg:w-48 hidden sm:table-cell">Tags</th>
                <th className="px-4 py-3 w-24 text-right">Added</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProblems.map((p) => (
                <tr key={p.id} className="hover:bg-blue-50/30 dark:bg-[#89b4fa]/10 transition-colors">
                  <td className="px-4 py-3">
                    <Link to={`/problem/${p.slug}`} className="text-[#004b91] dark:text-[#89b4fa] font-medium text-[15px] hover:underline block truncate">
                      {p.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded font-medium border ${
                      p.difficulty === 'Easy' ? 'bg-green-50 text-green-700 border-green-200' : 
                      p.difficulty === 'Hard' ? 'bg-red-50 text-red-700 border-red-200' : 
                      'bg-yellow-50 text-yellow-700 border-yellow-200' 
                    }`}>
                      {p.difficulty || 'Medium'}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <div className="flex gap-1 overflow-hidden" style={{ maxWidth: '200px' }}>
                      {p.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[11px] font-mono bg-gray-100 dark:bg-[#313244] text-gray-600 dark:text-[#bac2de] px-1.5 py-0.5 rounded truncate">
                          {tag}
                        </span>
                      ))}
                      {p.tags.length > 2 && <span className="text-[11px] text-gray-400">+{p.tags.length - 2}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-400 text-[12px] font-mono">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-12 text-center text-gray-500 dark:text-[#a6adc8]">
            No problems found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
