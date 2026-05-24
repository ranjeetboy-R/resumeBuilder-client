import { Phone } from "lucide-react";
import dummy_profile from '@/public/dummy_profile.webp';


const MinimalImageTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-3 overflow-hidden bg-white">

        {/* LEFT – 3D SIDEBAR */}
        <aside className="col-span-1 bg-linear-to-b from-zinc-900 to-zinc-800 text-white md:p-8 p-5 relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,white,transparent_60%)]" />
          {/* Image */}
          {data.personal_info?.image && (
            <div className="flex justify-center md:mb-10 mb-5 relative z-10">
              <img
                src={
                  data?.personal_info?.image
                    ? data.personal_info.image instanceof File ||
                      data.personal_info.image instanceof Blob
                      ? URL.createObjectURL(data.personal_info.image)
                      : typeof data.personal_info.image === "string"
                        ? data.personal_info.image
                        : "/dummy_profile.webp"
                    : "/dummy_profile.webp"
                }
                className="md:w-36 w-15 md:h-36 h-15 aspect-square print:w-30 print:h-30 rounded-full object-cover border-4 shadow-xl"
                style={{ borderColor: accentColor }}
              />
            </div>
          )}

          {/* Contact */}
          <section className="md:mb-10 mb-5 relative z-10">
            {
              (data.personal_info?.phone || data.personal_info?.email || data.personal_info?.location) &&
              <h3 className="text-xs tracking-widest text-zinc-400 mb-4">
                CONTACT
              </h3>
            }

            <div className="space-y-3 text-sm">
              {data.personal_info?.phone && (
                <div className="flex items-center gap-3">
                  <Phone size={14} color={accentColor} />
                  <span>{data.personal_info.phone}</span>
                </div>
              )}
              {data.personal_info?.email && (
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-300">{data.personal_info.email}</span>
                </div>
              )}
              {data.personal_info?.location && (
                <div className="flex items-center text-gray-300 gap-3">
                  <span>{data.personal_info.location}</span>
                </div>
              )}
            </div>
          </section>

          {/* Skills */}
          {data.skills?.length > 0 && (
            <section className="relative z-10">
              <h3 className="text-xs tracking-widest text-zinc-400 mb-4">
                SKILLS
              </h3>
              <div className="flex flex-wrap gap-2 whitespace-nowrap">
                {data.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full backdrop-blur-md border transition hover:-translate-y-1 hover:shadow-lg"
                    style={{ borderColor: accentColor, color: accentColor }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education?.length > 0 && (
            <section>
              <h2
                className="text-xs tracking-widest mb-4 text-zinc-400 mt-10"
              >
                EDUCATION
              </h2>
              <div className="space-y-4 text-sm">
                {data.education.map((edu, i) => (
                  <div key={i}>
                    <p style={{ color: accentColor }} className="font-semibold mb-2">
                      {edu.degree}
                    </p>
                    <p className="text-zinc-300 text-xs">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {formatDate(edu.graduation_date)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>

        {/* RIGHT – FLOATING CONTENT */}
        <main className="col-span-2 bg-zinc-50 md:p-10 p-5">

          {/* Header Card */}
          <div className="bg-white rounded-xl p-8 shadow-[-5px_5px_10px_rgba(0,0,0,0.1)] md:mb-10 mb-5">
            <h1 className="text-4xl font-bold capitalize text-zinc-900 tracking-wide">
              {data.personal_info?.full_name || "Your Name"}
            </h1>
            <p
              className="uppercase text-sm tracking-widest font-semibold mt-2"
              style={{ color: accentColor }}
            >
              {data.personal_info?.profession || ""}
            </p>
          </div>

          {/* Summary */}
          {data.professional_summary && (
            <section className="md:mb-10 mb-5">
              <h2
                className="text-xs tracking-widest font-bold mb-4"
                style={{ color: accentColor }}
              >
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-sm leading-relaxed text-zinc-700">
                {data.professional_summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {data.experience?.length > 0 && (
            <section className="md:mb-10 mb-5">
              <h2
                className="text-xs tracking-widest font-bold mb-6"
                style={{ color: accentColor }}
              >
                EXPERIENCE
              </h2>
              <div className="space-y-6">
                {data.experience.map((exp, i) => (
                  <div
                    key={i}
                    className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
                  >
                    <div className="flex justify-between">
                      <h3 className="font-semibold text-zinc-900">
                        {exp.position}
                      </h3>
                      <span className="text-xs text-zinc-500">
                        {formatDate(exp.start_date)} – {" "}
                        {exp.is_current ? "Present" : formatDate(exp.end_date)}
                      </span>
                    </div>
                    <p
                      className="text-sm font-medium mt-1"
                      style={{ color: accentColor }}
                    >
                      {exp.company}
                    </p>
                    {exp.description && (
                      <ul className="list-disc list-inside mt-2 text-sm text-zinc-700 space-y-1">
                        {exp.description.split("\n").map((line, j) => (
                          <li key={j}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.project?.length > 0 && (
            <section>
              <h2
                className="text-xs tracking-widest font-bold mb-6"
                style={{ color: accentColor }}
              >
                PROJECTS
              </h2>
              <div className="space-y-6">
                {data.project.map((project, i) => (
                  <div
                    key={i}
                    className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
                  >
                    <h3 className="font-semibold text-zinc-900">
                      {project.name}
                    </h3>
                    <p
                      className="text-sm font-medium"
                      style={{ color: accentColor }}
                    >
                      {project.type}
                    </p>
                    {project.description && (
                      <ul className="list-disc list-inside mt-2 text-sm text-zinc-700 space-y-1">
                        {project.description.split("\n").map((line, j) => (
                          <li key={j}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default MinimalImageTemplate;
