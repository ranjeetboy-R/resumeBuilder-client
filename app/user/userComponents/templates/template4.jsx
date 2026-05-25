import rgba from "./rgba";

const ProfessionalTemplate = ({ data, accentColor = "#6366F1" }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  const {
    personal_info,
    professional_summary,
    skills = [],
    experience = [],
    education = [],
    project = [],
  } = data || {};

  return (
    <div className="w-full min-h-screen bg-gray-50 relative overflow-hidden">

      {/* BACKGROUND BLOBS */}
      <div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: accentColor }}
      />

      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: accentColor }}
      />

      {/* MAIN CONTENT */}
      <div className="relative max-w-5xl mx-auto p-8 space-y-6">

        {/* HERO SECTION WITH IMAGE + BACKDROP */}
        <div className="relative bg-white rounded-2xl p-6 shadow-lg overflow-hidden">

          {/* IMAGE BACKDROP EFFECT */}
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-20"
            style={{ backgroundColor: accentColor }}
          />

          <div className="flex items-center gap-6">

            {personal_info?.image && (
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-2xl blur-md opacity-40"
                  style={{ backgroundColor: accentColor }}
                />

                <img
                  src={personal_info.image}
                  className="relative w-28 h-28 rounded-2xl object-cover border-2"
                  style={{ borderColor: accentColor }}
                />
              </div>
            )}

            <div>
              <h1 className="text-3xl capitalize font-bold">
                {personal_info?.full_name}
              </h1>

              <p className="text-sm text-gray-500">
                {personal_info?.profession}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {personal_info?.location}
              </p>
            </div>
          </div>
        </div>

        {/* SUMMARY CARD */}
        <div
          className="bg-white p-6 rounded-2xl shadow-sm border"
          style={{ borderColor: rgba(accentColor, 0.2) }}
        >
          <h2 className="font-bold mb-2" style={{ color: accentColor }}>
            Summary
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            {professional_summary}
          </p>
        </div>

        {/* GRID SECTIONS */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* SKILLS CARD */}
          <div
            className="bg-white p-5 rounded-2xl shadow-sm border"
            style={{ borderColor: rgba(accentColor, 0.2) }}
          >
            <h2 className="font-bold mb-3" style={{ color: accentColor }}>
              Skills
            </h2>

            <div className="flex flex-wrap gap-2">
              {skills.map((s, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-1 rounded-full border"
                  style={{
                    borderColor: rgba(accentColor, 0.4),
                    backgroundColor: rgba(accentColor, 0.05),
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* EDUCATION */}
          <div
            className="bg-white p-5 rounded-2xl shadow-sm border"
            style={{ borderColor: rgba(accentColor, 0.2) }}
          >
            <h2 className="font-bold mb-3" style={{ color: accentColor }}>
              Education
            </h2>

            {education.map((e, i) => (
              <div key={i} className="mb-2">
                <p className="text-sm font-semibold">
                  {e.degree}
                </p>
                <p className="text-xs text-gray-500">
                  {e.institution}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* EXPERIENCE */}
        <div
          className="bg-white p-6 rounded-2xl shadow-sm border"
          style={{ borderColor: rgba(accentColor, 0.2) }}
        >
          <h2 className="font-bold mb-4" style={{ color: accentColor }}>
            Experience
          </h2>

          <div className="space-y-5">
            {experience.map((exp) => (
              <div
                key={exp._id}
                className="relative pl-4"
              >
                <div
                  className="absolute left-0 top-1 w-2 h-2 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />

                <h3 className="text-sm font-semibold">
                  {exp.position} · {exp.company}
                </h3>

                <p className="text-xs text-gray-500">
                  {formatDate(exp.start_date)} -{" "}
                  {exp.is_current ? "Present" : formatDate(exp.end_date)}
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <div
          className="bg-white p-6 rounded-2xl shadow-sm border"
          style={{ borderColor: rgba(accentColor, 0.2) }}
        >
          <h2 className="font-bold mb-4" style={{ color: accentColor }}>
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-3">
            {project.map((p) => (
              <div
                key={p._id}
                className="p-3 rounded-xl border"
                style={{
                  borderColor: rgba(accentColor, 0.2),
                  backgroundColor: rgba(accentColor, 0.03),
                }}
              >
                <h3 className="text-sm font-semibold">{p.name}</h3>
                <p className="text-xs text-gray-600">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfessionalTemplate;