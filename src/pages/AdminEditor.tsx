import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { Save, Eye, Edit2, Play, Download } from 'lucide-react';

export function AdminEditor() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { problems, addProblem, updateProblem, role } = useAppStore();

  const isNew = slug === 'new';
  const existing = !isNew ? problems.find(p => p.slug === slug) : null;

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    difficulty: 'Medium',
    tags: '',
    groups: '',
    statement: '# Problem Statement\\n\\nWrite content here using Markdown and LaTeX: $O(n)$.',
    editorial: '',
    sourceCode: '',
    attachments: [] as Attachment[]
  });

  const [activeTab, setActiveTab] = useState<'statement' | 'editorial' | 'sourceCode'>('statement');
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (role === 'guest') {
      navigate('/admin');
    }
  }, [role, navigate]);

  useEffect(() => {
    if (existing) {
      setFormData({
        title: existing.title,
        slug: existing.slug,
        difficulty: existing.difficulty || 'Medium',
        tags: existing.tags.join(', '),
        groups: existing.groups.join(', '),
        statement: existing.statement,
        editorial: existing.editorial || '',
        sourceCode: existing.sourceCode || '',
        attachments: existing.attachments || []
      });
    }
  }, [existing]);

  const autoSlug = (title: string) => {
    return title.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData(prev => ({
      ...prev,
      title,
      slug: isNew && !prev.slug ? autoSlug(title) : prev.slug
    }));
  };

  const handleSave = () => {
    const data = {
        title: formData.title,
        slug: formData.slug || autoSlug(formData.title),
        difficulty: formData.difficulty,
        tags: formData.tags.split(',').map(s => s.trim()).filter(Boolean),
        groups: formData.groups.split(',').map(s => s.trim()).filter(Boolean),
        statement: formData.statement,
        editorial: formData.editorial,
        sourceCode: formData.sourceCode,
        attachments: formData.attachments
    };

    if (isNew) {
      addProblem(data);
    } else if (existing) {
      updateProblem(existing.id, data);
    }
    navigate(`/problem/${data.slug}`);
  };

  const downloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(problems, null, 2));
    const dt = document.createElement('a');
    dt.setAttribute("href", dataStr);
    dt.setAttribute("download", "problems.json");
    dt.click();
  };

  if (role === 'guest') return null;

  return (
    <div className="flex-1 py-6 max-w-6xl w-full">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-[#111] dark:text-[#cdd6f4]">{isNew ? 'New Problem' : 'Edit Problem'}</h1>
        <div className="flex space-x-3">
          <button onClick={downloadJSON} className="flex items-center text-sm px-3 py-1.5 border border-gray-300 dark:border-[#45475a] rounded bg-white dark:bg-[#1e1e2e] hover:bg-gray-50 dark:bg-[#181825]">
            <Download className="w-4 h-4 mr-1.5" /> Export Data
          </button>
          <button onClick={handleSave} className="flex items-center text-sm px-4 py-1.5 bg-[#004b91] dark:bg-[#89b4fa] dark:text-[#11111b] hover:bg-blue-800 dark:hover:bg-[#b4befe] text-white rounded font-medium">
            <Save className="w-4 h-4 mr-1.5" /> Save Problem
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Meta Info */}
        <div className="md:col-span-1 space-y-4 bg-white dark:bg-[#1e1e2e] p-5 border border-gray-200 dark:border-[#313244]">
          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-[#a6adc8] uppercase tracking-wide mb-1">Title</label>
            <input 
              value={formData.title} onChange={handleTitleChange}
              className="w-full text-sm p-2 border border-gray-300 dark:border-[#45475a] rounded focus:border-[#004b91] dark:focus:border-[#89b4fa] dark:border-[#89b4fa] focus:ring-1 focus:ring-[#004b91] dark:focus:ring-[#89b4fa] outline-none" 
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-[#a6adc8] uppercase tracking-wide mb-1">Slug</label>
            <input 
              value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})}
              className="w-full text-sm p-2 border border-gray-300 dark:border-[#45475a] rounded font-mono focus:border-[#004b91] dark:focus:border-[#89b4fa] dark:border-[#89b4fa] focus:ring-1 outline-none" 
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-[#a6adc8] uppercase tracking-wide mb-1">Difficulty</label>
            <select 
              value={formData.difficulty} onChange={e => setFormData({...formData, difficulty: e.target.value})}
              className="w-full text-sm p-2 border border-gray-300 dark:border-[#45475a] rounded focus:border-[#004b91] dark:focus:border-[#89b4fa] dark:border-[#89b4fa] outline-none bg-white dark:bg-[#1e1e2e]"
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-[#a6adc8] uppercase tracking-wide mb-1">Tags (comma separated)</label>
            <input 
              value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})}
              placeholder="Graph, DFS, Math"
              className="w-full text-sm p-2 border border-gray-300 dark:border-[#45475a] rounded focus:border-[#004b91] dark:focus:border-[#89b4fa] dark:border-[#89b4fa] outline-none" 
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-[#a6adc8] uppercase tracking-wide mb-1">Groups / Path</label>
            <input 
              value={formData.groups} onChange={e => setFormData({...formData, groups: e.target.value})}
              placeholder="Topic/Math, HSG9"
              className="w-full text-sm p-2 border border-gray-300 dark:border-[#45475a] rounded focus:border-[#004b91] dark:focus:border-[#89b4fa] dark:border-[#89b4fa] outline-none" 
            />
            <p className="text-[11px] text-gray-400 mt-1">Use slashes for nested groups, commas for multiple.</p>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-[#313244]">
            <label className="block text-xs font-bold text-gray-500 dark:text-[#a6adc8] uppercase tracking-wide mb-2">Attachments (PDF/Image)</label>
            <input 
              type="file"
              accept=".pdf,image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const { uploadFile } = useAppStore.getState();
                try {
                  const url = await uploadFile(file);
                  const isPdf = file.name.toLowerCase().endsWith('.pdf');
                  const newExt = {
                     id: Date.now().toString(),
                     name: file.name,
                     url,
                     type: isPdf ? 'pdf' : 'image' as any
                  };
                  setFormData(prev => ({ ...prev, attachments: [...prev.attachments, newExt] }));
                } catch (err) {
                  alert("Upload failed");
                }
              }}
              className="text-xs mb-3 w-full"
            />
            <div className="space-y-2">
              {formData.attachments.map(att => (
                 <div key={att.id} className="flex items-center justify-between bg-gray-50 dark:bg-[#181825] border border-gray-200 dark:border-[#313244] p-2 text-sm rounded">
                   <span className="truncate w-3/4" title={att.name}>{att.name}</span>
                   <button 
                     onClick={() => setFormData(prev => ({ ...prev, attachments: prev.attachments.filter(a => a.id !== att.id) }))}
                     className="text-red-500 hover:text-red-700 text-xs font-medium"
                   >
                     Remove
                   </button>
                 </div>
              ))}
            </div>
            <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">
              Files are converted to Base64 and stored in local JSON. Use carefully with large files. To use inside statement: <br/> <code className="bg-gray-100 dark:bg-[#313244] p-0.5 rounded">![Image](url)</code>
            </p>
          </div>
        </div>

        {/* Editor */}
        <div className="md:col-span-2 flex flex-col bg-white dark:bg-[#1e1e2e] border border-gray-200 dark:border-[#313244]">
           <div className="flex border-b border-gray-200 dark:border-[#313244] bg-gray-50 dark:bg-[#181825] px-2 pt-2 justify-between items-center">
             <div className="flex space-x-1">
                {(['statement', 'editorial', 'sourceCode'] as const).map(t => (
                  <button 
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`px-4 py-2 text-sm font-medium border-t border-l border-r rounded-t-md ${activeTab === t ? 'bg-white dark:bg-[#1e1e2e] border-gray-200 dark:border-[#313244] text-[#111] dark:text-[#cdd6f4] -mb-[1px]' : 'border-transparent text-gray-500 dark:text-[#a6adc8] hover:text-gray-800 dark:text-[#cdd6f4]'}`}
                  >
                    {t === 'sourceCode' ? 'Code' : t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
             </div>
             <button 
               onClick={() => setShowPreview(!showPreview)}
               className="flex items-center text-xs font-medium text-gray-600 dark:text-[#bac2de] hover:text-[#004b91] dark:hover:text-[#89b4fa] dark:text-[#89b4fa] px-2"
             >
               {showPreview ? <><Edit2 className="w-3 h-3 mr-1"/> Editor</> : <><Eye className="w-3 h-3 mr-1"/> Preview</>}
             </button>
           </div>
           
           <div className="flex-1 min-h-[500px]">
             {showPreview ? (
                <div className="p-6 overflow-y-auto w-full max-w-full">
                  {activeTab === 'sourceCode' ? (
                     <MarkdownRenderer content={`\`\`\`cpp\n${formData[activeTab]}\n\`\`\``} />
                  ) : (
                     <MarkdownRenderer content={formData[activeTab]} />
                  )}
                </div>
             ) : (
                <textarea
                  value={formData[activeTab]}
                  onChange={e => setFormData({...formData, [activeTab]: e.target.value})}
                  className="w-full h-full min-h-[500px] p-4 font-mono text-[13px] border-none focus:ring-0 outline-none resize-y text-gray-800 dark:text-[#cdd6f4]"
                  spellCheck={false}
                />
             )}
           </div>
        </div>
      </div>
    </div>
  );
}
