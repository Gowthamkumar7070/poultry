import { useShop } from "@/shop/useShop";
import { useCallback, useState } from "react";
import { ArrowRight, Maximize2 } from "lucide-react";
import { Link } from "react-router-dom";
import { imageUrl } from "@/utils/imageUrl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { galleryImages } from "@/data/gallery";

const categories = ["All", "Farm", "Products", "Store", "Eggs"];

export function GallerySection({ compact = false }: { compact?: boolean }) {
  const { t } = useShop();
  const [active, setActive] = useState("All");
  const [preview, setPreview] = useState<number | null>(null);
  const filtered =
    active === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === active);
  const images = (compact ? filtered.slice(0, 4) : filtered).map((image) => ({
    ...image,
    title: t(image.title),
  }));

  const count = images.length;
  const step = useCallback(
    (direction: number) => {
      setPreview((index) =>
        index === null ? null : (index + direction + count) % count,
      );
    },
    [count],
  );

  return (
    <section
      id="gallery"
      className="section gallery-section"
      data-section="/gallery"
    >
      <div className="shell">
        <div className="section-toolbar">
          <SectionHeader
            eyebrow={t("Gallery")}
            title={
              <>
                {t("Farm &", "ఫారం,")} <em>{t("Shop", "దుకాణం")}</em>
              </>
            }
            align="left"
          />
          {compact && (
            <Link className="text-link" to="/gallery">
              {t("View Gallery", "ఫోటోలు చూడండి")} <ArrowRight size={17} />
            </Link>
          )}
        </div>
        <div
          className="filters"
          role="group"
          aria-label={t("Filter photos", "చిత్రాలు ఎంచుకోండి")}
        >
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {t(category)}
            </button>
          ))}
        </div>
        <Reveal
          key={active}
          className={`gallery-grid ${compact ? "gallery-compact" : ""}`}
        >
          {images.map((image, index) => (
            <button
              type="button"
              key={image.id}
              onClick={() => setPreview(index)}
              className="gallery-item"
              aria-label={t(`View ${image.title}`, `${image.title} చూడండి`)}
            >
              <img
                src={imageUrl(image.src)}
                data-category={image.category}
                alt={image.title}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-caption">
                {image.title}
                <Maximize2 size={16} />
              </span>
            </button>
          ))}
        </Reveal>
      </div>
      <ImageLightbox
        image={preview === null ? null : images[preview]}
        onClose={() => setPreview(null)}
        onStep={images.length > 1 ? step : undefined}
      />
    </section>
  );
}
