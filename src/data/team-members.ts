import { siteMedia } from "@/config/media";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
};

const memberBio =
  "VAIB là hệ sinh thái sản xuất hình ảnh trọn gói. Chúng tôi kết hợp sức mạnh của Hạ tầng Studio, Đội ngũ Mỹ thuật In-house và Mạng lưới Đạo diễn hàng đầu.";

export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "Nguyễn Minh Chiến",
    role: "Art Designers",
    bio: memberBio,
    photo: siteMedia.team.hero,
  },
  {
    id: "member-2",
    name: "Nguyễn Minh Chiến",
    role: "Art Designers",
    bio: memberBio,
    photo: siteMedia.team.hero,
  },
  {
    id: "member-3",
    name: "Nguyễn Minh Chiến",
    role: "Art Designers",
    bio: memberBio,
    photo: siteMedia.team.hero,
  },
  {
    id: "member-4",
    name: "Nguyễn Minh Chiến",
    role: "Art Designers",
    bio: memberBio,
    photo: siteMedia.team.hero,
  },
  {
    id: "member-5",
    name: "Nguyễn Minh Chiến",
    role: "Art Designers",
    bio: memberBio,
    photo: siteMedia.team.hero,
  },
  {
    id: "member-6",
    name: "Nguyễn Minh Chiến",
    role: "Art Designers",
    bio: memberBio,
    photo: siteMedia.team.hero,
  },
];
