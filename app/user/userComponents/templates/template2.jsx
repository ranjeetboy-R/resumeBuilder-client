import rgba from "./rgba";

const MinimalImageTemplate = ({ data, accentColor = "#6366F1" }) => {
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
    <div className="w-full max-w-5xl mx-auto bg-gray-50 p-6">

      {/* HEADER */}
      <div
        className="rounded-2xl p-6 text-white shadow-lg relative overflow-hidden bg-linear-to-br from-slate-700 to-slate-900"
      >
        <div className="flex items-center gap-5">

          {personal_info?.image && (
            <img
              src={personal_info.image}
              className="w-24 h-24 rounded-2xl object-cover border-2 border-white"
            />
          )}

          <div>
            <h1 className="text-3xl capitalize font-bold">
              {personal_info?.full_name}
            </h1>
            <p className="text-sm opacity-90">
              {personal_info?.profession}
            </p>
            <p className="text-xs opacity-70 mt-1">
              {personal_info?.location}
            </p>
          </div>
        </div>
      </div>

      {/* GRID BODY */}
      <div className="grid md:grid-cols-3 gap-6 mt-6">

        {/* LEFT SIDE */}
        <div className="space-y-4">

          {/* CONTACT */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold mb-2" style={{
              color: accentColor,
              borderColor: rgba(accentColor, 0.3),
            }}>Contact</h2>
            <p className="text-xs text-gray-600">{personal_info?.email}</p>
            <p className="text-xs text-gray-600">{personal_info?.phone}</p>
          </div>

          {/* SKILLS */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold mb-2" style={{
              color: accentColor,
              borderColor: rgba(accentColor, 0.3),
            }}>Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s, i) => (
                <span
                  key={i}
                  className="text-xs px-2 border py-1 rounded-full"
                  style={{ borderColor: rgba(accentColor, 0.5), background: rgba(accentColor, 0.05) }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* EDUCATION */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold mb-2" style={{
              color: accentColor,
              borderColor: rgba(accentColor, 0.3),
            }}>Education</h2>
            {education.map((e) => (
              <div key={e._id} className="mb-2">
                <p className="text-sm font-medium">{e.degree}</p>
                <p className="text-xs text-gray-500">{e.institution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-2 space-y-4">

          {/* SUMMARY */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h2 className="font-semibold mb-2" style={{
              color: accentColor,
              borderColor: rgba(accentColor, 0.3),
            }}>Summary</h2>
            <p className="text-sm text-gray-600">
              {professional_summary}
            </p>
          </div>

          {/* EXPERIENCE */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h2 className="font-semibold mb-3" style={{
              color: accentColor,
              borderColor: rgba(accentColor, 0.3),
            }}>Experience</h2>

            <div className="space-y-4">
              {experience.map((exp) => (
                <div
                  key={exp._id}
                  className="border-l-4 pl-4"
                  style={{ borderColor: accentColor }}
                >
                  <h3 className="font-semibold text-sm">
                    {exp.position} · {exp.company}
                  </h3>

                  <p className="text-xs text-gray-500">
                    {formatDate(exp.start_date)} -{" "}
                    {exp.is_current ? "Present" : formatDate(exp.end_date)}
                  </p>

                  <p className="text-xs text-gray-600 mt-1">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PROJECTS */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h2 className="font-semibold mb-3" style={{
              color: accentColor,
              borderColor: rgba(accentColor, 0.3),
            }}>Projects</h2>

            <div className="grid md:grid-cols-2 gap-3">
              {project.map((p) => (
                <div
                  key={p._id}
                  className="p-3 rounded-lg border hover:shadow-md transition"
                >
                  <h3 className="text-sm font-semibold">{p.name}</h3>
                  <p className="text-xs text-gray-600 mt-1">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MinimalImageTemplate;