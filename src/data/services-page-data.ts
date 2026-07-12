import {
  getPublicMediaUrl,
  STORAGE_BUCKETS,
  STORAGE_PATHS,
} from "@/lib/storage";

const ecosystem = STORAGE_PATHS.images.ecosystem;

export type ServicesShowcaseSlide = {
  id: string;
  label: string;
  title: string;
  description: string;
  imagePath: string;
  poster: string;
};

function toSlide(
  id: string,
  imagePath: string,
  label: string,
  title: string,
  description: string,
): ServicesShowcaseSlide {
  return {
    id,
    label,
    title,
    description,
    imagePath,
    poster: getPublicMediaUrl(STORAGE_BUCKETS.images, imagePath),
  };
}

export const visualCraftCards = [
  {
    id: "art",
    title: "Art",
    description:
      "Đội ngũ mỹ thuật in-house phát triển concept, visual identity và art direction cho mọi định dạng sản xuất.",
  },
  {
    id: "set-design",
    title: "Set Design",
    description:
      "Thiết kế và dựng set chuyên nghiệp — từ phông sạch, cyclorama đến không gian phức tạp theo brief thương hiệu.",
  },
  {
    id: "tvc-kv",
    title: "TVC/KV",
    description:
      "Sản xuất TVC, KV và social content với quy trình quản lý sản xuất chặt chẽ, tối ưu cho đa nền tảng.",
  },
] as const;

export const productionShowcase = {
  label: "Production Floor",
  title: "Production Management",
  description:
    "Dịch vụ quản lý sản xuất trọn gói — từ pre-production, điều phối set đến hậu kỳ, đảm bảo tiến độ và chất lượng hình ảnh cho mọi campaign.",
  imagePath: ecosystem.slide3,
  poster: getPublicMediaUrl(STORAGE_BUCKETS.images, ecosystem.slide3),
  ctaLabel: "Book Now",
  ctaHref: "/contact",
};

export const facilityStudioSlides: ServicesShowcaseSlide[] = [
  toSlide(
    "cyclorama",
    ecosystem.slide1,
    "Studio Cyclorama 250m²",
    "Professional Studio Complex",
    "Hệ thống 5 studio chuyên nghiệp với trần cao, ánh sáng đa dạng và không gian linh hoạt cho mọi định dạng sản xuất.",
  ),
  toSlide(
    "studio-a",
    ecosystem.slide2,
    "Studio A",
    "Professional Studio Complex",
    "Không gian studio đa năng, phù hợp TVC, chụp ảnh sản phẩm và sản xuất nội dung thương hiệu.",
  ),
  toSlide(
    "lighting",
    ecosystem.slide3,
    "Lighting Grid",
    "Precision Lighting Infrastructure",
    "Hạ tầng ánh sáng chuẩn quốc tế, hỗ trợ quay phim, chụp ảnh và sản xuất nội dung thương hiệu.",
  ),
  toSlide(
    "blackbox",
    ecosystem.slide4,
    "Blackbox Studio",
    "Professional Studio Complex",
    "Studio blackbox linh hoạt cho set-up phức tạp, quay phim và chụp ảnh thương mại.",
  ),
  toSlide(
    "underwater",
    ecosystem.slide5,
    "Underwater / Splash",
    "Specialty Production Facility",
    "Hồ bơi chuyên dụng và hạ tầng underwater/splash sẵn sàng cho mọi set-up đặc biệt.",
  ),
];

export const facilityPropsSlides: ServicesShowcaseSlide[] = [
  toSlide(
    "props-set",
    ecosystem.slide4,
    "Set Props",
    "Curated Prop Library",
    "Kho props đa dạng — đồ nội thất, đạo cụ trang trí và vật phẩm styling cho mọi concept.",
  ),
  toSlide(
    "props-styling",
    ecosystem.slide5,
    "Styling Props",
    "On-set Styling Support",
    "Đội ngũ styling hỗ trợ chọn lựa và bố trí props phù hợp từng shot và từng thương hiệu.",
  ),
  toSlide(
    "props-rental",
    ecosystem.slide2,
    "Prop Rental",
    "Flexible Rental Packages",
    "Gói thuê props linh hoạt theo ngày hoặc theo dự án, tối ưu chi phí sản xuất.",
  ),
];
