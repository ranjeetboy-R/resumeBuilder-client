import rgba from "./rgba";

const ProfessionalTemplate = ({ data, accentColor = "#2563EB" }) => {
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
        <div className="w-full max-w-6xl mx-auto bg-white flex shadow-lg">

            {/* LEFT SIDEBAR */}
            <div
                className="w-1/3 p-6 text-white bg-linear-to-br from-slate-700 to-slate-900"
            >
                {/* PROFILE */}
                <div className="text-center">
                    {personal_info?.image && (
                        <img
                            src={personal_info.image}
                            className="w-24 h-24 mx-auto rounded-full object-cover border-2"
                            style={{ borderColor: rgba(accentColor, 1),  }}
                        />
                    )}

                    <h1 className="text-xl capitalize font-bold mt-3">
                        {personal_info?.full_name}
                    </h1>

                    <p className="text-sm opacity-90">
                        {personal_info?.profession}
                    </p>
                </div>

                {/* CONTACT */}
                <div className="mt-6 text-xs space-y-1 opacity-90">
                    <p>{personal_info?.email}</p>
                    <p>{personal_info?.phone}</p>
                    <p>{personal_info?.location}</p>
                </div>

                {/* SKILLS */}
                <div className="mt-6">
                    <h2 className="font-semibold mb-2">Skills</h2>

                    <div className="flex flex-wrap gap-2">
                        {skills.map((s, i) => (
                            <span
                                key={i}
                                className="text-xs px-2 py-1 border rounded-full"
                                style={{ borderColor: rgba(accentColor, 0.7),  }}
                            >
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="w-2/3 p-8 space-y-6">

                {/* SUMMARY */}
                <section>
                    <h2
                        className="text-lg font-bold pb-1 border-b"
                        style={{
                            color: accentColor,
                            borderColor: rgba(accentColor, 0.3),
                        }}
                    >
                        Summary
                    </h2>

                    <p className="text-sm text-gray-600 mt-2">
                        {professional_summary}
                    </p>
                </section>

                {/* EXPERIENCE */}
                <section>
                    <h2
                        className="text-lg font-bold pb-1 border-b"
                        style={{
                            color: accentColor,
                            borderColor: rgba(accentColor, 0.3),
                        }}
                    >
                        Experience
                    </h2>

                    <div className="space-y-4 mt-3">
                        {experience.map((exp) => (
                            <div
                                key={exp._id}
                                className="pl-4 border-l-4"
                                style={{ borderColor: accentColor }}
                            >
                                <h3 className="font-semibold text-sm">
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
                </section>

                {/* PROJECTS */}
                <section>
                    <h2
                        className="text-lg font-bold pb-1 border-b"
                        style={{
                            color: accentColor,
                            borderColor: rgba(accentColor, 0.3),
                        }}
                    >
                        Projects
                    </h2>

                    <div className="grid md:grid-cols-2 gap-3 mt-3">
                        {project.map((p) => (
                            <div
                                key={p._id}
                                className="p-3 border rounded-md hover:shadow-sm transition"
                                style={{
                                    borderColor: rgba(accentColor, 0.2),
                                    backgroundColor: rgba(accentColor, 0.03),
                                }}
                            >
                                <h3 className="font-semibold text-sm">
                                    {p.name}
                                </h3>
                                <p className="text-xs text-gray-600">
                                    {p.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* EDUCATION */}
                <section>
                    <h2
                        className="text-lg font-bold pb-1 border-b"
                        style={{
                            color: accentColor,
                            borderColor: rgba(accentColor, 0.3),
                        }}
                    >
                        Education
                    </h2>

                    {education.map((e, i) => (
                        <div key={i} className="mt-2">
                            <p className="text-sm font-semibold">
                                {e.degree} - {e.institution}
                            </p>
                            <p className="text-xs text-gray-500">
                                {e.field} • {e.graduation_date}
                            </p>
                        </div>
                    ))}
                </section>

            </div>
        </div>
    );
};

export default ProfessionalTemplate;