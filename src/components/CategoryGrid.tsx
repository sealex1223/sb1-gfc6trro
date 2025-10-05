import { Camera, Video, Lightbulb, Plane, Aperture, Film, Box } from 'lucide-react';
import { Category } from '../lib/supabase';

const categoryIcons: Record<string, any> = {
  'dslr-cameras': Camera,
  'mirrorless-cameras': Camera,
  'ef-lenses': Aperture,
  'rf-lenses': Aperture,
  'prime-lenses': Aperture,
  'drones': Plane,
  'lighting-flashes': Lightbulb,
  'telephoto-zoom': Aperture,
  'standard-zoom': Aperture,
  'cinema-cameras': Video,
  'accessories': Box,
  'mirrorless-apsc': Camera,
  'mirrorless-full-frame': Camera,
  'cages': Box,
  'rigs': Film
};

interface CategoryGridProps {
  categories: Category[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section id="categories" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-xl text-gray-600">Find the perfect gear for your creative vision</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug] || Camera;
            return (
              <div
                key={category.id}
                className="group bg-gray-50 hover:bg-blue-50 rounded-xl p-6 text-center transition-all cursor-pointer transform hover:scale-105 hover:shadow-lg"
              >
                <div className="bg-white group-hover:bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors shadow-md">
                  <Icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{category.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
