'use client';

import { useState } from 'react';
import SkeletonImage from './SkeletonImage';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from '@/data/gallery';

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredPhotos = activeCategory === "Semua" 
    ? GALLERY_PHOTOS 
    : GALLERY_PHOTOS.filter(photo => photo.category === activeCategory);

  return (
    <div className="w-full">
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {GALLERY_CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-1.5 text-sm ${
              activeCategory === category 
                ? 'btn-primary' 
                : 'btn-secondary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <PhotoProvider>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => (
            <PhotoView key={photo.id} src={photo.src}>
              <div className="relative aspect-square overflow-hidden bg-[#1A1A1A] border border-[#252525] cursor-pointer group">
                <SkeletonImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transform-gpu transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] grayscale group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 pointer-events-none z-20">
                  <span className="text-white text-sm font-bold uppercase tracking-wider font-heading">
                    {photo.category}
                  </span>
                </div>
              </div>
            </PhotoView>
          ))}
        </div>
      </PhotoProvider>
    </div>
  );
}
