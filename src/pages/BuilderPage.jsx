import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import LiveResumePreview from '../components/resume/LiveResumePreview';
import { Plus, Trash2, ChevronDown, ChevronUp, Wand2 } from 'lucide-react';

const BuilderPage = () => {
    const { resumeData, updatePersonalInfo, updateSection, addEntry, removeEntry, loadSampleData } = useResume();
    const [activeSection, setActiveSection] = useState('personal');

    const sections = [
        { id: 'personal', label: 'Personal Info' },
        { id: 'summary', label: 'Summary' },
        { id: 'education', label: 'Education' },
        { id: 'experience', label: 'Experience' },
        { id: 'projects', label: 'Projects' },
        { id: 'skills', label: 'Skills' },
    ];

    return (
        <div className="flex h-[calc(100vh-64px)] bg-gray-50">
            {/* Left Panel - Editor Form (Scrollable) */}
            <div className="w-1/2 overflow-y-auto border-r border-gray-200 p-8 bg-white">
                <div className="max-w-xl mx-auto space-y-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-900">Resume Details</h2>
                        <button
                            onClick={loadSampleData}
                            className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                        >
                            <Wand2 className="w-3 h-3" />
                            Load Sample Data
                        </button>
                    </div>

                    {/* Section Navigation */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 noscrollbar">
                        {sections.map(s => (
                            <button
                                key={s.id}
                                onClick={() => setActiveSection(s.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeSection === s.id
                                        ? 'bg-gray-900 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>

                    {/* Forms */}
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

                        {/* Personal Info */}
                        {activeSection === 'personal' && (
                            <div className="space-y-4">
                                <Input label="Full Name" value={resumeData.personalInfo.fullName} onChange={(v) => updatePersonalInfo('fullName', v)} />
                                <div className="grid grid-cols-2 gap-4">
                                    <Input label="Email" value={resumeData.personalInfo.email} onChange={(v) => updatePersonalInfo('email', v)} />
                                    <Input label="Phone" value={resumeData.personalInfo.phone} onChange={(v) => updatePersonalInfo('phone', v)} />
                                </div>
                                <Input label="Location" value={resumeData.personalInfo.location} onChange={(v) => updatePersonalInfo('location', v)} />
                                <div className="grid grid-cols-2 gap-4">
                                    <Input label="LinkedIn URL" value={resumeData.personalInfo.linkedin} onChange={(v) => updatePersonalInfo('linkedin', v)} />
                                    <Input label="GitHub URL" value={resumeData.personalInfo.github} onChange={(v) => updatePersonalInfo('github', v)} />
                                </div>
                            </div>
                        )}

                        {/* Summary */}
                        {activeSection === 'summary' && (
                            <div className="space-y-4">
                                <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
                                <textarea
                                    value={resumeData.summary}
                                    onChange={(e) => updateSection('summary', e.target.value)}
                                    className="w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
                                    placeholder="Briefly describe your professional background and core competencies..."
                                />
                            </div>
                        )}

                        {/* Experience */}
                        {activeSection === 'experience' && (
                            <div className="space-y-6">
                                {resumeData.experience.map((exp, index) => (
                                    <div key={exp.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 relative group">
                                        <button onClick={() => removeEntry('experience', exp.id)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <div className="space-y-3">
                                            <Input label="Job Title" value={exp.role} onChange={(v) => {
                                                const newExp = [...resumeData.experience];
                                                newExp[index].role = v;
                                                updateSection('experience', newExp);
                                            }} />
                                            <Input label="Company" value={exp.company} onChange={(v) => {
                                                const newExp = [...resumeData.experience];
                                                newExp[index].company = v;
                                                updateSection('experience', newExp);
                                            }} />
                                            <Input label="Duration" placeholder="e.g. 2020 - Present" value={exp.duration} onChange={(v) => {
                                                const newExp = [...resumeData.experience];
                                                newExp[index].duration = v;
                                                updateSection('experience', newExp);
                                            }} />
                                            <textarea
                                                value={exp.description}
                                                onChange={(e) => {
                                                    const newExp = [...resumeData.experience];
                                                    newExp[index].description = e.target.value;
                                                    updateSection('experience', newExp);
                                                }}
                                                className="w-full h-32 p-3 bg-white border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                                                placeholder="Describe your responsibilities and achievements..."
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addEntry('experience', { role: '', company: '', duration: '', description: '' })}
                                    className="w-full py-3 border-2 border-dashed border-gray-200 text-gray-500 rounded-xl hover:border-indigo-500 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 font-medium"
                                >
                                    <Plus className="w-4 h-4" /> Add Experience
                                </button>
                            </div>
                        )}

                        {/* Projects */}
                        {activeSection === 'projects' && (
                            <div className="space-y-6">
                                {resumeData.projects.map((proj, index) => (
                                    <div key={proj.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 relative group">
                                        <button onClick={() => removeEntry('projects', proj.id)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <div className="space-y-3">
                                            <Input label="Project Name" value={proj.name} onChange={(v) => {
                                                const newProj = [...resumeData.projects];
                                                newProj[index].name = v;
                                                updateSection('projects', newProj);
                                            }} />
                                            <Input label="Link" placeholder="github.com/..." value={proj.link} onChange={(v) => {
                                                const newProj = [...resumeData.projects];
                                                newProj[index].link = v;
                                                updateSection('projects', newProj);
                                            }} />
                                            <textarea
                                                value={proj.description}
                                                onChange={(e) => {
                                                    const newProj = [...resumeData.projects];
                                                    newProj[index].description = e.target.value;
                                                    updateSection('projects', newProj);
                                                }}
                                                className="w-full h-24 p-3 bg-white border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                                                placeholder="What did you build? What tech did you use?"
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addEntry('projects', { name: '', link: '', description: '' })}
                                    className="w-full py-3 border-2 border-dashed border-gray-200 text-gray-500 rounded-xl hover:border-indigo-500 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 font-medium"
                                >
                                    <Plus className="w-4 h-4" /> Add Project
                                </button>
                            </div>
                        )}

                        {/* Education */}
                        {activeSection === 'education' && (
                            <div className="space-y-6">
                                {resumeData.education.map((edu, index) => (
                                    <div key={edu.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 relative group">
                                        <button onClick={() => removeEntry('education', edu.id)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <div className="space-y-3">
                                            <Input label="School / University" value={edu.school} onChange={(v) => {
                                                const newEdu = [...resumeData.education];
                                                newEdu[index].school = v;
                                                updateSection('education', newEdu);
                                            }} />
                                            <Input label="Degree" value={edu.degree} onChange={(v) => {
                                                const newEdu = [...resumeData.education];
                                                newEdu[index].degree = v;
                                                updateSection('education', newEdu);
                                            }} />
                                            <Input label="Year" placeholder="e.g. 2020" value={edu.year} onChange={(v) => {
                                                const newEdu = [...resumeData.education];
                                                newEdu[index].year = v;
                                                updateSection('education', newEdu);
                                            }} />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addEntry('education', { school: '', degree: '', year: '' })}
                                    className="w-full py-3 border-2 border-dashed border-gray-200 text-gray-500 rounded-xl hover:border-indigo-500 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 font-medium"
                                >
                                    <Plus className="w-4 h-4" /> Add Education
                                </button>
                            </div>
                        )}

                        {/* Skills */}
                        {activeSection === 'skills' && (
                            <div className="space-y-4">
                                <label className="block text-sm font-medium text-gray-700">Skills (Comma Separated)</label>
                                <textarea
                                    value={resumeData.skills}
                                    onChange={(e) => updateSection('skills', e.target.value)}
                                    className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
                                    placeholder="React, Node.js, Python, AWS, Team Leadership..."
                                />
                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* Right Panel - Live Preview */}
            <div className="w-1/2 bg-slate-500/10 p-8 overflow-y-auto flex justify-center">
                <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] p-[15mm] transform scale-90 origin-top">
                    <LiveResumePreview />
                </div>
            </div>
        </div>
    );
};

const Input = ({ label, value, onChange, placeholder }) => (
    <div className="space-y-1">
        <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</label>
        <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
        />
    </div>
);

export default BuilderPage;
