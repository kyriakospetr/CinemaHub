import { IconMovie } from '@tabler/icons-react';
import { CATEGORY_LABEL } from '../constants/movie';
import type { MovieCategory } from '../constants/movie';

interface MediaCardProps {
    title: string;
    imageUrl?: string | null;
    category: MovieCategory;
    info: string;
    overlay: React.ReactNode;
    wrapper?: (children: React.ReactNode) => React.ReactNode;
}

export function MediaCard({ title, imageUrl, category, info, overlay, wrapper }: MediaCardProps) {
    const content = (
        <div className="group cursor-pointer block">
            <div className="relative aspect-2/3 rounded-xl overflow-hidden shadow-md mb-3 transition-transform duration-300 group-hover:-translate-y-2">
                {imageUrl ? (
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                        <IconMovie size={48} className="text-on-surface-variant/30" />
                    </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                    {overlay}
                </div>
            </div>
            <h3 className="font-serif font-semibold text-on-surface truncate">{title}</h3>
            <div className="flex items-center gap-2 text-on-surface-variant text-xs mt-0.5">
                <span>{CATEGORY_LABEL[category]}</span>
                <span className="w-1 h-1 rounded-full bg-on-surface-variant/40" />
                <span>{info}</span>
            </div>
        </div>
    );

    return wrapper ? <>{wrapper(content)}</> : content;
}
