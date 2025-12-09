import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  dragX?: number; // Optional prop to control visual rotation based on drag
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, dragX = 0 }) => {
  // Visual feedback for swipe direction
  const rotateVal = dragX * 0.05;
  const opacityLike = Math.min(Math.max(dragX / 100, 0), 1);
  const opacityNope = Math.min(Math.max(-dragX / 100, 0), 1);

  return (
    <div className="relative w-full h-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col select-none">
        
        {/* Swipe Overlays */}
        {/* LIKE Overlay */}
        <div 
            className="absolute top-8 left-8 z-20 border-4 border-green-500 rounded-lg px-4 py-2 transform -rotate-12 opacity-0 transition-opacity"
            style={{ opacity: opacityLike }}
        >
            <span className="text-4xl font-black text-green-500 uppercase tracking-widest">BEĞENDİM</span>
        </div>

        {/* NOPE Overlay */}
        <div 
            className="absolute top-8 right-8 z-20 border-4 border-red-500 rounded-lg px-4 py-2 transform rotate-12 opacity-0 transition-opacity"
            style={{ opacity: opacityNope }}
        >
             <span className="text-4xl font-black text-red-500 uppercase tracking-widest">GEÇ</span>
        </div>

        {/* Image/Icon Area */}
        <div className="relative h-2/5 bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6 border-b border-slate-100">
             <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-500 border border-slate-200 shadow-sm">
                #{project.id} {project.category}
             </div>
             <div className="text-[5rem] drop-shadow-2xl transform hover:scale-110 transition-transform duration-300">
                {project.icon}
             </div>
             <div className="absolute bottom-4 left-4 bg-green-100 text-green-800 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                {project.stats}
             </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 flex flex-col">
            <h2 className="text-2xl font-black text-slate-900 leading-tight mb-3">
                {project.title}
            </h2>
            
            <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 mb-4">
                {project.description}
            </p>

            {/* Benefit Box */}
            <div className="mt-auto bg-remaxBlue/5 rounded-2xl p-5 border border-remaxBlue/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-remaxBlue"></div>
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black text-remaxBlue uppercase tracking-widest">Proje Faydası</span>
                </div>
                <p className="text-slate-900 font-bold text-lg leading-tight">
                    {project.benefit}
                </p>
            </div>
        </div>
    </div>
  );
};

export default ProjectCard;
