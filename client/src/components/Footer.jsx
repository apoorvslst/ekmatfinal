import React from 'react';
import { Github, Database, FileText, Globe, Mail, Shield } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif font-bold text-white tracking-tight">EKMAT</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Advanced predictive simulation engine for analyzing the logistical, financial, and constitutional impact of "One Nation, One Election".
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-white mb-4 uppercase text-xs tracking-wider">Project</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Methodology</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Simulation Logic</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Source Code</a></li>
                        </ul>
                    </div>

                    {/* Data Sources */}
                    <div>
                        <h4 className="font-bold text-white mb-4 uppercase text-xs tracking-wider">Data Sources</h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <Database size={14} className="text-indigo-400" />
                                <span>Election Commission of India</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <FileText size={14} className="text-indigo-400" />
                                <span>Law Commission Report 2018</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Globe size={14} className="text-indigo-400" />
                                <span>Census Data 2011/2021</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Shield size={14} className="text-indigo-400" />
                                <span>CRPF Deployment Stats</span>
                            </li>
                        </ul>
                    </div>

                    {/* Disclaimer */}
                    <div>
                        <h4 className="font-bold text-white mb-4 uppercase text-xs tracking-wider">Disclaimer</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            This tool is a simulation for educational and analytical purposes only. Estimates regarding costs, security deployment, and election cycles are based on publicly available data and probabilistic modeling. Not an official government tool.
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>© 2026 EKMAT Project. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
