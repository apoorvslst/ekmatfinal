
import React from 'react';
import { Play } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function DemoSection() {
    const { t } = useLanguage();

    return (
        <section className="bg-white border-b border-slate-200 py-20 relative overflow-hidden">
            {/* Background Gradients & Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(99,102,241,0.08),transparent_50%)]" />

            <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">

                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-8 rounded-full">
                    <Play size={12} className="fill-current" />
                    {t('labelWalkthrough')}
                </div>

                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                    {t('demoTitlePre')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-orange-500">{t('demoTitleHighlight')}</span>
                </h2>

                <p className="text-slate-600 max-w-2xl mx-auto mb-12 text-lg">
                    {t('demoDesc')}
                </p>

                {/* Video Container */}
                <div className="relative aspect-video max-w-4xl mx-auto overflow-hidden shadow-2xl shadow-indigo-200 border border-slate-200 rounded-xl group">

                    {/* Placeholder / Thumbnail - In a real app, replace with <video> or youtube embed */}
                    <div className="absolute inset-0 bg-slate-100 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2560&auto=format&fit=crop')] bg-cover bg-center group-hover:opacity-90 transition-opacity duration-500">
                        <div className="absolute inset-0 bg-slate-900/20" />

                        <button className="relative z-10 w-20 h-20 bg-white/80 backdrop-blur-md border border-white/40 flex items-center justify-center text-indigo-600 rounded-full group-hover:scale-110 group-hover:bg-white transition-all duration-300 shadow-xl">
                            <Play size={32} className="ml-1 fill-current" />
                        </button>
                    </div>

                    {/* Actual Video Tag (Uncomment and use provided asset path) */}
                    {/* 
                    <video 
                        className="w-full h-full object-cover"
                        controls
                        poster="/path/to/poster.jpg"
                    >
                        <source src="/path/to/demo_video.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video> 
                    */}
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

            </div>
        </section>
    );
}
