"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Editor from '@/components/editor/Editor'
import { PremiumCard } from '@/components/ui/PremiumCard'
import { ChevronLeft, Save, Globe, Calendar as CalendarIcon, Clock } from 'lucide-react'
import Link from 'next/link'

export default function NewArticle() {
  // State for content
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  
  // State for SEO
  const [description, setDescription] = useState('')
  const [seoTitle, setSeoTitle] = useState('')
  
  // State for Scheduling
  const [isScheduled, setIsScheduled] = useState(false)
  const [publishDate, setPublishDate] = useState('')
  
  // State for Saving
  const [isSaving, setIsSaving] = useState(false)
  const router = useRouter()

  const handleFinalize = async (status: 'draft' | 'published' | 'scheduled') => {
    if (!title) return alert("Please enter a title");
    setIsSaving(true);

    try {
      const response = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          seoTitle: seoTitle || title,
          description,
          content,
          status: isScheduled ? 'scheduled' : status,
          publishedAt: isScheduled ? publishDate : new Date().toISOString(),
        }),
      });

      if (response.ok) {
        alert("Success! Article saved.");
        router.push('/admin/articles');
      } else {
        const err = await response.json();
        alert("Error: " + err.error);
      }
    } catch (error) {
      alert("Something went wrong saving the article.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* HEADER NAVIGATION */}
      <div className="flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-10 py-4">
        <Link href="/admin/articles" className="flex items-center text-surface-300 hover:text-white transition-colors">
          <ChevronLeft size={20} />
          <span className="ml-1 font-medium">Back</span>
        </Link>
        
        <div className="flex items-center space-x-3">
          <button 
            disabled={isSaving}
            onClick={() => handleFinalize('draft')}
            className="flex items-center space-x-2 px-4 py-2 text-surface-300 hover:text-white transition-all font-medium"
          >
            <Save size={18} />
            <span className="hidden sm:inline">Save Draft</span>
          </button>

          <button 
            onClick={() => setIsScheduled(!isScheduled)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all font-medium ${isScheduled ? 'bg-white/10 text-white' : 'text-surface-300 hover:text-white'}`}
          >
            <CalendarIcon size={18} />
            <span>{isScheduled ? 'Scheduled' : 'Schedule'}</span>
          </button>

          <button 
            disabled={isSaving}
            onClick={() => handleFinalize('published')}
            className="flex items-center space-x-2 bg-white text-black px-6 py-2 rounded-full font-bold hover:opacity-90 transition-all shadow-premium"
          >
            <Globe size={18} />
            <span>{isSaving ? 'Saving...' : (isScheduled ? 'Confirm Schedule' : 'Publish Now')}</span>
          </button>
        </div>
      </div>

      {/* WRITING AREA */}
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Schedule Panel */}
        {isScheduled && (
          <div className="bg-surface-100 p-6 rounded-[24px] animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <label className="text-xs font-bold uppercase tracking-wider text-surface-300 mb-2 block">Release Date & Time</label>
                <input 
                  type="datetime-local" 
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                  className="w-full bg-surface-200 border-none rounded-xl p-3 text-white outline-none focus:ring-1 focus:ring-white/20"
                />
              </div>
              <div className="sm:pt-6">
                <p className="text-sm text-surface-300 flex items-center gap-2">
                  <Clock size={16} />
                  Automatic publishing enabled.
                </p>
              </div>
            </div>
          </div>
        )}

        <textarea
          placeholder="Article Title"
          rows={1}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-transparent text-5xl font-bold border-none outline-none resize-none placeholder:text-surface-100"
        />
        
        <div className="min-h-[400px]">
          <Editor content={content} onChange={setContent} />
        </div>

        {/* SEO SECTION */}
        <div className="mt-20 pt-10 border-t border-white/5">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Globe size={20} className="text-surface-300" />
            SEO Configuration
          </h3>
          
          <PremiumCard className="space-y-6 bg-surface-100/50">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-surface-300 mb-2 block">Search Engine Title</label>
              <input 
                type="text"
                placeholder="Focus Keyword + Title"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full bg-surface-200 border-none rounded-xl p-3 text-white outline-none focus:ring-1 focus:ring-white/20"
              />
              <p className="text-[10px] text-surface-300 mt-2">Recommended: 60 characters.</p>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-surface-300 mb-2 block">Meta Description</label>
              <textarea 
                rows={3}
                placeholder="Summarize for Google search results..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-surface-200 border-none rounded-xl p-3 text-white outline-none focus:ring-1 focus:ring-white/20 resize-none"
              />
              <p className="text-[10px] text-surface-300 mt-2">Recommended: 150-160 characters.</p>
            </div>
          </PremiumCard>
        </div>
      </div>
    </div>
  )
}