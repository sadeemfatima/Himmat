import { useState } from 'react';

const CATEGORY_PHOTOS: Record<string, string> = {
  Engineering: '/src/assets/images/spotlight_solar_dehydrator_1797609851113.jpg',
  Health: '/src/assets/images/project_water_sensor_1797609852917.jpg',
  Education: '/src/assets/images/project_braille_reader_1797609851159.jpg',
  Software: '/src/assets/images/project_campus_software_1797610227425.jpg',
  Startups: '/src/assets/images/project_rice_packaging_1797610227736.jpg',
  Arts: '/src/assets/images/project_folk_zines_1797610228619.jpg',
};

const DEFAULT_PHOTO = '/src/assets/images/hero_campus_workshop_1797609850798.jpg';

interface ProjectImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  coverColor?: string;
  category?: string;
}

export function ProjectImage({
  src,
  alt,
  className = '',
  category,
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  const fallbackSrc = (category && CATEGORY_PHOTOS[category]) || DEFAULT_PHOTO;
  const resolvedSrc = !src || hasError ? fallbackSrc : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!hasError) setHasError(true);
      }}
      className={`block w-full aspect-[16/10] object-cover bg-[#F7F8FA] ${className}`}
    />
  );
}
