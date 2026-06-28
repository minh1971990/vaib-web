export type TeamBenefitCard = {
  id: string;
  text: string;
  variant: "accent" | "blue" | "dark";
  icon: "project" | "team" | "user" | "skill" | "clock" | "diamond";
};

export const careersIntro =
  "VAIB tìm kiếm những con người thực chiến, có tư duy thị giác mạnh và tinh thần làm nghề nghiêm túc. Chúng tôi tin vào tay nghề, trách nhiệm và sự phối hợp đội nhóm, hơn là những danh xưng hoa mỹ. VAIB luôn tìm kiếm những producer, creative và technical talents muốn làm việc trong môi trường sản xuất hình ảnh chuyên nghiệp – thực chiến – tiêu chuẩn cao. Tại VAIB, bạn sẽ:";

export const careersHighlights: TeamBenefitCard[] = [
  {
    id: "highlight-1",
    text: "Tham gia trực tiếp vào các dự án commercial, TVC, key visual và social content cho các thương hiệu lớn",
    variant: "accent",
    icon: "project",
  },
  {
    id: "highlight-2",
    text: "Tham gia trực tiếp vào các dự án commercial, TVC, key visual và social content cho các thương hiệu lớn",
    variant: "blue",
    icon: "team",
  },
  {
    id: "highlight-3",
    text: "Tham gia trực tiếp vào các dự án commercial, TVC, key visual và social content cho các thương hiệu lớn",
    variant: "dark",
    icon: "user",
  },
];

export const careersFitCards: TeamBenefitCard[] = [
  {
    id: "fit-1",
    text: "Bạn có tư duy hình ảnh tốt, tinh thần trách nhiệm cao và muốn làm việc trong môi trường sản xuất chuyên nghiệp",
    variant: "accent",
    icon: "skill",
  },
  {
    id: "fit-2",
    text: "Bạn sẵn sàng học hỏi, phối hợp tốt với team và chịu được nhịp độ dự án thực chiến",
    variant: "blue",
    icon: "clock",
  },
  {
    id: "fit-3",
    text: "Bạn muốn phát triển sự nghiệp lâu dài trong ngành sản xuất hình ảnh và thương hiệu",
    variant: "dark",
    icon: "diamond",
  },
];
