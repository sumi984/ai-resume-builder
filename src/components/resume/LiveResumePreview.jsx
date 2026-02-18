import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { MapPin, Mail, Phone, Github, Linkedin, ExternalLink } from 'lucide-react';

const LiveResumePreview = () => {
    const { resumeData } = useResume();
    const { personalInfo, summary, education, experience, projects, skills } = resumeData;

    return (
        <div className="w-full bg-white text-gray-900 font-sans text-sm leading-relaxed" id="resume-preview">
            {/* Header */}
            <header className="border-b-2 border-gray-900 pb-6 mb-6">
                <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">{personalInfo.fullName || 'Your Name'}</h1>
                <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-600">
                    {personalInfo.email && (
                        <div className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.linkedin && (
                        <div className="flex items-center gap-1">
                            <Linkedin className="w-3 h-3" />
                            <span>{personalInfo.linkedin}</span>
                        </div>
                    )}
                    {personalInfo.github && (
                        <div className="flex items-center gap-1">
                            <Github className="w-3 h-3" />
                            <span>{personalInfo.github}</span>
                        </div>
                    )}
                </div>
            </header>

            {/* Content */}
            <div className="space-y-6">
                {/* Summary */}
                {summary && (
                    <section>
                        <h3 className="font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3 text-xs">Professional Summary</h3>
                        <p className="text-gray-700">{summary}</p>
                    </section>
                )}

                {/* Experience */}
                {experience.length > 0 && (
                    <section>
                        <h3 className="font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3 text-xs">Experience</h3>
                        <div className="space-y-4">
                            {experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-gray-900">{exp.role}</h4>
                                        <span className="text-xs text-gray-500 font-medium">{exp.duration}</span>
                                    </div>
                                    <div className="text-sm text-gray-800 font-medium mb-1">{exp.company}</div>
                                    <p className="text-gray-600 whitespace-pre-line">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {projects.length > 0 && (
                    <section>
                        <h3 className="font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3 text-xs">Projects</h3>
                        <div className="space-y-4">
                            {projects.map((proj) => (
                                <div key={proj.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-gray-900 flex items-center gap-2">
                                            {proj.name}
                                            {proj.link && <ExternalLink className="w-3 h-3 text-gray-400" />}
                                        </h4>
                                    </div>
                                    <p className="text-gray-600">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <section>
                        <h3 className="font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3 text-xs">Education</h3>
                        <div className="space-y-2">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline">
                                        <h4 className="font-bold text-gray-900">{edu.school}</h4>
                                        <span className="text-xs text-gray-500 font-medium">{edu.year}</span>
                                    </div>
                                    <div className="text-gray-700">{edu.degree}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {skills && (
                    <section>
                        <h3 className="font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-1 mb-3 text-xs">Skills</h3>
                        <p className="text-gray-700 leading-relaxed">{skills}</p>
                    </section>
                )}
            </div>
        </div>
    );
};

export default LiveResumePreview;
