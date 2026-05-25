const template1 = ({ data, accentColor = "#000" }) => {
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
        <div className="w-full max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">

            {/* HEADER */}
            <div
                className="p-6 text-white"
                style={{ backgroundColor: accentColor }}
            >
                <div className="flex items-center gap-4">

                    {personal_info?.image && (
                        <img
                            src={personal_info.image}
                            alt="profile"
                            className="w-20 h-20 rounded-full object-cover border-2 border-white"
                        />
                    )}

                    <div>
                        <h1 className="text-2xl capitalize font-bold">
                            {personal_info?.full_name}
                        </h1>
                        <p className="text-sm opacity-90">
                            {personal_info?.profession}
                        </p>
                        <p className="text-xs opacity-80">
                            {personal_info?.location}
                        </p>
                    </div>
                </div>
            </div>

            {/* BODY */}
            <div className="p-6 space-y-6">

                {/* SUMMARY */}
                {professional_summary && (
                    <section>
                        <h2 className="text-lg font-semibold mb-2">Summary</h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {professional_summary}
                        </p>
                    </section>
                )}

                {/* SKILLS */}
                {skills.length > 0 && (
                    <section>
                        <h2 className="text-lg font-semibold mb-2">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, i) => (
                                <span
                                    key={i}
                                    className="text-xs px-3 py-1 rounded-full bg-gray-100"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* EXPERIENCE */}
                {experience.length > 0 && (
                    <section>
                        <h2 className="text-lg font-semibold mb-2">Experience</h2>

                        <div className="space-y-4">
                            {experience.map((exp) => (
                                <div
                                    key={exp._id}
                                    className="border-l-2 pl-4"
                                    style={{ borderColor: accentColor }}
                                >
                                    <h3 className="font-semibold">
                                        {exp.position} - {exp.company}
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
                )}

                {/* EDUCATION */}
                {education.length > 0 && (
                    <section>
                        <h2 className="text-lg font-semibold mb-2">Education</h2>

                        {education.map((edu) => (
                            <div key={edu._id} className="mb-2">
                                <p className="font-medium text-sm">
                                    {edu.degree} - {edu.institution}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {edu.field} • {edu.graduation_date}
                                </p>
                            </div>
                        ))}
                    </section>
                )}

                {/* PROJECTS */}
                {project.length > 0 && (
                    <section>
                        <h2 className="text-lg font-semibold mb-2">Projects</h2>

                        <div className="grid md:grid-cols-2 gap-3">
                            {project.map((p) => (
                                <div key={p._id} className="p-3 border rounded-lg">
                                    <h3 className="font-medium text-sm">{p.name}</h3>
                                    <p className="text-xs text-gray-600 mt-1">
                                        {p.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
};

export default template1;