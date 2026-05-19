import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { ChevronLeft, Info, FileCode, CheckCircle, ArrowLeft, Trash2 } from 'lucide-react';

export function ProblemView() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { problems, role, deleteProblem } = useAppStore();
  const [tab, setTab] = useState<'statement' | 'editorial' | 'code'>('statement');
  
  const problem = problems.find(p => p.slug === slug);

  if (!problem) {
    return <div className="p-8 text-center text-gray-500 dark:text-[#a6adc8]">Problem not found.</div>;
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this problem?")) {
      deleteProblem(problem.id);
      navigate('/');
    }
  };

  return (
    <div className="flex-1 py-6 max-w-4xl">
      <Link to="/" className="inline-flex items-center text-sm text-gray-500 dark:text-[#a6adc8] hover:text-[#004b91] dark:hover:text-[#89b4fa] dark:text-[#89b4fa] mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Problems
      </Link>

      <div className="bg-white dark:bg-[#1e1e2e] border border-gray-200 dark:border-[#313244] shadow-sm p-6 sm:p-8">
        <div className="border-b border-gray-200 dark:border-[#313244] pb-4 mb-6">
          <div className="flex justify-between items-start">
            <h1 className="text-2xl font-bold text-[#111] dark:text-[#cdd6f4] leading-tight">
              {problem.title}
            </h1>
            {role !== 'guest' && (
              <div className="flex space-x-2 ml-4 flex-shrink-0">
                <Link to={`/admin/edit/${problem.slug}`} className="px-3 py-1 bg-gray-100 dark:bg-[#313244] text-sm font-medium text-gray-700 dark:text-[#bac2de] hover:bg-gray-200 rounded">
                  Edit
                </Link>
                <button 
                  onClick={handleDelete}
                  className="px-2 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded text-sm font-medium flex items-center"
                  title="Delete Problem"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          
          <div className="flex flex-wrap items-center mt-3 gap-3 text-[13px] text-gray-600 dark:text-[#bac2de]">
             <span className={`font-medium px-2 py-0.5 rounded border ${
                problem.difficulty === 'Easy' ? 'bg-green-50 text-green-700 border-green-200' : 
                problem.difficulty === 'Hard' ? 'bg-red-50 text-red-700 border-red-200' : 
                'bg-yellow-50 text-yellow-700 border-yellow-200' 
              }`}>
                {problem.difficulty || 'Medium'}
              </span>
              <span className="text-gray-300">|</span>
              <div className="flex font-mono gap-1.5">
                {problem.tags.map(t => (
                  <span key={t} className="bg-gray-100 dark:bg-[#313244] px-1.5 py-0.5 rounded text-gray-500 dark:text-[#a6adc8]">{t}</span>
                ))}
              </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-6 border-b border-gray-100 dark:border-[#181825] mb-6">
          <button 
            onClick={() => setTab('statement')}
            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${tab === 'statement' ? 'border-[#004b91] dark:border-[#89b4fa] text-[#004b91] dark:text-[#89b4fa]' : 'border-transparent text-gray-500 dark:text-[#a6adc8] hover:text-gray-800 dark:text-[#cdd6f4]'}`}
          >
            Statement
          </button>
          
          {problem.editorial && (
             <button 
               onClick={() => setTab('editorial')}
               className={`pb-2 text-sm font-medium border-b-2 transition-colors ${tab === 'editorial' ? 'border-[#004b91] dark:border-[#89b4fa] text-[#004b91] dark:text-[#89b4fa]' : 'border-transparent text-gray-500 dark:text-[#a6adc8] hover:text-gray-800 dark:text-[#cdd6f4]'}`}
             >
               Editorial
             </button>
          )}

          {problem.sourceCode && (
             <button 
               onClick={() => setTab('code')}
               className={`pb-2 text-sm font-medium border-b-2 transition-colors ${tab === 'code' ? 'border-[#004b91] dark:border-[#89b4fa] text-[#004b91] dark:text-[#89b4fa]' : 'border-transparent text-gray-500 dark:text-[#a6adc8] hover:text-gray-800 dark:text-[#cdd6f4]'}`}
             >
               Solution Code
             </button>
          )}
        </div>

        {/* Content */}
        <div>
          {tab === 'statement' && (
            <>
              <MarkdownRenderer content={problem.statement} />
              {problem.attachments && problem.attachments.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-[#313244]">
                  <h3 className="text-lg font-semibold mb-4 text-[#111] dark:text-[#cdd6f4]">Attached Materials</h3>
                  <div className="space-y-6">
                    {problem.attachments.map(att => (
                      <div key={att.id} className="border border-gray-200 dark:border-[#313244] rounded overflow-hidden">
                        <div className="bg-gray-50 dark:bg-[#181825] px-4 py-2 text-sm font-medium border-b border-gray-200 dark:border-[#313244] flex justify-between items-center">
                          <span>{att.name}</span>
                          <a href={att.url} download={att.name} className="text-[#004b91] dark:text-[#89b4fa] hover:underline text-xs">Download</a>
                        </div>
                        <div className="p-4 bg-white dark:bg-[#1e1e2e] flex justify-center">
                          {att.type === 'image' ? (
                            <img src={att.url} alt={att.name} className="max-w-full h-auto object-contain" style={{ maxHeight: '800px' }} />
                          ) : att.type === 'pdf' ? (
                            <object data={att.url} type="application/pdf" width="100%" height="800px" className="rounded-sm">
                              <p>It appears you don't have a PDF plugin for this browser. <a href={att.url}>Click here to download the PDF file.</a></p>
                            </object>
                          ) : (
                            <a href={att.url} className="text-[#004b91] dark:text-[#89b4fa] underline">Open {att.name}</a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
          {tab === 'editorial' && problem.editorial && <MarkdownRenderer content={problem.editorial} />}
          {tab === 'code' && problem.sourceCode && (
            <MarkdownRenderer content={`\`\`\`cpp\n${problem.sourceCode.trim()}\n\`\`\``} />
          )}
        </div>
      </div>
    </div>
  );
}
