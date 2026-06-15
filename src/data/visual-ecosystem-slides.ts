import {
  getPublicMediaUrl,
  STORAGE_BUCKETS,
  STORAGE_PATHS,
} from "@/lib/storage";

const ecosystem = STORAGE_PATHS.images.ecosystem;

/** Slide copy + explicit Supabase image path (ecosystem/slide-N.jpg).
 *  Manage files in Dashboard → Storage → images → ecosystem/.
 *  To replace slide-1.jpg: delete the old file first, then upload the new one
 *  with that exact name (renaming onto an existing name can show a cached copy).
 */
const visualEcosystemSlideData = [
  {
    id: "cyclorama",
    imagePath: ecosystem.slide1,
    label: "Cyclorama",
    title: "Bridging the Gap Between Vision & Reality",
    description:
      "VAIB là hệ sinh thái sản xuất hình ảnh trọn gói. Chúng tôi kết hợp sức mạnh của Hạ tầng Studio, Đội ngũ Mỹ thuật In-house và Mạng lưới Đạo diễn hàng đầu để hiện thực hóa tầm nhìn thương hiệu của bạn.",
    localFallback: "/homepage-bg.jpeg",
  },
  {
    id: "studio-a",
    imagePath: ecosystem.slide2,
    label: "Studio A",
    title: "Professional Studio Complex",
    description:
      "Hệ thống 5 studio chuyên nghiệp với trần cao, ánh sáng đa dạng và không gian linh hoạt cho mọi định dạng sản xuất.",
    localFallback: "/showreel-mock1.jpeg",
  },
  {
    id: "lighting",
    imagePath: ecosystem.slide3,
    label: "Lighting Grid",
    title: "Precision Lighting Infrastructure",
    description:
      "Hạ tầng ánh sáng chuẩn quốc tế, hỗ trợ quay phim, chụp ảnh và sản xuất nội dung thương hiệu.",
    localFallback: "/homepage-bg.jpeg",
  },
  {
    id: "artistry",
    imagePath: ecosystem.slide4,
    label: "Art Direction",
    title: "In-house Artistry Team",
    description:
      "Đội ngũ mỹ thuật in-house đồng hành từ concept đến set design, đảm bảo tính thẩm mỹ và nhất quán thương hiệu.",
    localFallback: "/showreel-mock1.jpeg",
  },
  {
    id: "solutions",
    imagePath: ecosystem.slide5,
    label: "Full Solutions",
    title: "End-to-end Production Solutions",
    description:
      "Giải pháp sản xuất trọn gói cho TVC, OOH, digital campaign và event production.",
    localFallback: "/homepage-bg.jpeg",
  },
] as const;

export const visualEcosystemSlides = visualEcosystemSlideData.map((slide) => ({
  id: slide.id,
  label: slide.label,
  title: slide.title,
  description: slide.description,
  imagePath: slide.imagePath,
  poster: getPublicMediaUrl(
    STORAGE_BUCKETS.images,
    slide.imagePath,
    slide.localFallback,
  ),
}));
