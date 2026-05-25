import { LayoutDashboard, LayoutTemplate, Mail, User2Icon } from "lucide-react";
import { RiIdCardLine, RiUser3Line, RiUserCommunityLine } from "react-icons/ri";
import classic from '@/public/classic.png';
import modern from '@/public/modern.png';
import minimal from '@/public/minimal.png';
import minimalImage from '@/public/minimalImage.png';
import dummyProfile from '@/public/dummy_profile.webp'

export const adminPageItems = [
    {
        title: "Dashboard",
        href: '/admin',
        icon: LayoutDashboard
    },
    {
        title: "Users",
        href: '/admin/users',
        icon: User2Icon
    },
    {
        title: "Messages",
        href: '/admin/message',
        icon: Mail
    },
]

export const userPageItems = [
    {
        title: "Dashboard",
        href: '/user',
        icon: LayoutDashboard
    },
    {
        title: "Templates",
        href: '/user/ourTemplates',
        icon: LayoutTemplate
    },
    {
        title: "Public Resumes",
        href: '/user/publicResumes',
        icon: RiUserCommunityLine
    },
    {
        title: "Id Card",
        href: '/user/idCard',
        icon: RiIdCardLine
    },
    {
        title: "Profile",
        href: '/user/profile',
        icon: RiUser3Line
    }
]

export const ResumeColors = ["#9333ea", "#d97706", "#dc2626", "#0284c7", "#16a34a"]

export const colors = [
    { name: "Blue", value: "#3B82F6" },
    { name: "Red", value: "#EF4444" },
    { name: "Green", value: "#22C55E" },
    { name: "Yellow", value: "#EAB308" },
    { name: "Purple", value: "#8B5CF6" },
    { name: "Pink", value: "#EC4899" },
    { name: "Indigo", value: "#6366F1" },
    { name: "Teal", value: "#14B8A6" },
    { name: "Orange", value: "#F97316" },
    { name: "Gray", value: "#6B7280" },
    { name: "Black", value: "#111827" },

    { name: "Cyan", value: "#06B6D4" },
    { name: "Lime", value: "#84CC16" },
    { name: "Amber", value: "#F59E0B" },
    { name: "Rose", value: "#F43F5E" },
    { name: "Sky", value: "#0EA5E9" },
    { name: "Violet", value: "#7C3AED" },
    { name: "Fuchsia", value: "#D946EF" },
    { name: "Emerald", value: "#10B981" },
    { name: "Stone", value: "#78716C" },
    { name: "Slate", value: "#475569" },

    { name: "Brown", value: "#92400E" },
    { name: "Mint", value: "#5EEAD4" },
    { name: "Olive", value: "#65A30D" },
    { name: "Coral", value: "#FB7185" },
    { name: "Navy", value: "#1E3A8A" },
    { name: "Maroon", value: "#7F1D1D" },
    { name: "Lavender", value: "#E9D5FF" },
    { name: "Peach", value: "#FDBA74" },
    { name: "Charcoal", value: "#374151" },
    { name: "Sand", value: "#FDE68A" },

    { name: "Aqua", value: "#2DD4BF" },
    { name: "Turquoise", value: "#0D9488" },
    { name: "Chocolate", value: "#7C2D12" },
    { name: "Coffee", value: "#4B2E2B" },
    { name: "Beige", value: "#F5F5DC" },
    { name: "Ivory", value: "#FFFFF0" },
    { name: "Crimson", value: "#DC2626" },
    { name: "Magenta", value: "#C026D3" },
    { name: "Plum", value: "#6B21A8" },
    { name: "Mustard", value: "#CA8A04" },

    { name: "Forest", value: "#14532D" },
    { name: "SeaGreen", value: "#059669" },
    { name: "IceBlue", value: "#E0F2FE" },
    { name: "Steel", value: "#64748B" },
    { name: "Ash", value: "#9CA3AF" },
    { name: "Wine", value: "#881337" },
    { name: "Copper", value: "#B45309" },
    { name: "Bronze", value: "#92400E" },
    { name: "Ruby", value: "#BE123C" },
    { name: "Sapphire", value: "#1D4ED8" },

    { name: "Turquoise Blue", value: "#40E0D0" },
    { name: "Periwinkle", value: "#CCCCFF" },
    { name: "Cerulean", value: "#007BA7" },
    { name: "Mint Green", value: "#98FF98" },
    { name: "Kelly Green", value: "#4CBB17" },
    { name: "Chartreuse", value: "#7FFF00" },
    { name: "Goldenrod", value: "#DAA520" },
    { name: "Sunset Orange", value: "#FF4500" },
    { name: "Tangerine", value: "#FFA500" },
    { name: "Blush", value: "#DE5D83" },

    { name: "Lilac", value: "#C8A2C8" },
    { name: "Mauve", value: "#E0B0FF" },
    { name: "Taupe", value: "#483C32" },
    { name: "Graphite", value: "#383838" },
    { name: "Slate Blue", value: "#6A5ACD" },
    { name: "Indigo Dye", value: "#091F92" },
    { name: "Pistachio", value: "#93C572" },
    { name: "Rust", value: "#B7410E" },
    { name: "Brick Red", value: "#CB4154" },
    { name: "Champagne", value: "#F7E7CE" }
];

export const templates = [
    {
        id: "classic",
        name: "Classic Professional",
        preview: "A traditional ATS-friendly resume layout with structured sections, clean typography, and formal corporate design."
    },
    {
        id: "modern",
        name: "Modern Professional",
        preview: "A sleek and balanced layout with modern spacing, accent highlights, and improved visual hierarchy for tech and startup roles."
    },
    {
        id: "minimal-image",
        name: "Minimal Image",
        preview: "A minimal layout featuring a clean profile image section with simple typography and focused content structure."
    },
    {
        id: "minimal",
        name: "Ultra Minimal",
        preview: "A distraction-free resume design focused purely on content with maximum readability and clean spacing."
    },
    {
        id: "template1",
        name: "Editorial Grid",
        preview: "A print-inspired grid layout with structured columns, ideal for professional corporate and academic resumes."
    },
    {
        id: "template2",
        name: "Card Stack Layout",
        preview: "A modern card-based design where each section is separated into soft elevated blocks for better readability."
    },
    {
        id: "template3",
        name: "Sidebar Professional",
        preview: "A structured two-column layout with a dedicated sidebar for profile, skills, and contact details."
    },
    {
        id: "template4",
        name: "Modern Clean Flow",
        preview: "A vertically flowing clean layout with subtle sections and smooth visual hierarchy for a polished resume experience."
    }
];

export const templatesPreview = [
    {
        id: "classic",
        name: "Classic",
        preview: classic
    },
    {
        id: "modern",
        name: "Modern",
        preview: modern
    },
    {
        id: "minimal-image",
        name: "Minimal Image",
        preview: minimalImage
    },
    {
        id: "minimal",
        name: "Minimal",
        preview: minimal
    },
]



// export const dummyResumesData = {
//     // ----------------------------------------------------- Resume 3 ------------------------------------------------------
//     personal_info: {
//         full_name: "Riley Morgan",
//         email: "riley.morgan@example.com",
//         phone: "0 1122334455",
//         location: "Austin, TX, USA",
//         linkedin: "https://www.linkedin.com/in/rileymorgan",
//         website: "https://www.rileym.dev",
//         profession: "Backend Developer",
//         image: dummyProfile
//     },
//     _id: "89f4c53d3e6gg59397dd259g",
//     userId: "89e3f1cedg3997fgh14f8f09",
//     title: "Riley's Resume",
//     public: true,
//     professional_summary: "Dedicated Backend Developer with 7+ years of experience building secure, high-performance APIs and microservices using Node.js, Python, and PostgreSQL. Passionate about scalability, automation, and clean architecture.",
//     skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "CI/CD", "Redis", "GraphQL", "AWS"],
//     experience: [
//         {
//             company: "DataNest Solutions",
//             position: "Senior Backend Engineer",
//             start_date: "2021-03",
//             end_date: "Present",
//             description: "Developed distributed microservices using Node.js and Docker. Implemented API rate limiting, authentication, and background job processing using Redis and Bull.",
//             is_current: true,
//             _id: "89f4c53d3e6gg59397dd259h"
//         },
//         {
//             company: "CloudCore Systems",
//             position: "Backend Developer",
//             start_date: "2016-07",
//             end_date: "2021-02",
//             description: "Maintained and scaled backend systems built on Python and PostgreSQL. Automated deployments with GitLab CI/CD and improved API response time by 35%.",
//             is_current: false,
//             _id: "89f4c53d3e6gg59397dd259i"
//         }
//     ],
//     education: [
//         {
//             institution: "Texas Institute of Technology",
//             degree: "B.E.",
//             field: "Information Technology",
//             graduation_date: "2016-05",
//             gpa: "3.9",
//             _id: "89f4c53d3e6gg59397dd259j"
//         },
//         {
//             institution: "Central High School",
//             degree: "High School Diploma",
//             field: "Science",
//             graduation_date: "2012-04",
//             gpa: "",
//             _id: "89f4c53d3e6gg59397dd259k"
//         }
//     ],
//     template: "minimal-image",
//     accent_color: "#F59E0B",
//     project: [
//         {
//             name: "Invoicr - Invoice Management System",
//             type: "Web Application (FinTech)",
//             description: "Invoicr is a secure web platform that allows freelancers and small businesses to generate, track, and automate professional invoices. Built with Node.js, MongoDB, and Stripe integration.",
//             _id: "89f4c53d3e6gg59397dd259l"
//         },
//         {
//             name: "API Monitor Dashboard",
//             type: "DevOps Tool",
//             description: "A real-time API monitoring dashboard for microservices. Tracks latency, uptime, and error rates using Prometheus and Grafana.",
//             _id: "89f4c53d3e6gg59397dd259m"
//         }
//     ],
//     updatedAt: "2025-09-25T15:26:49.652Z",
//     createdAt: "2025-09-25T15:26:49.652Z"
// }
