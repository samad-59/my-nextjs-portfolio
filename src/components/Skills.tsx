"use client";
import React from "react";

interface Skill {
  name: string;
  level: string;
  color?: string; // added optional color property
}


const Skills: React.FC = () => {
  const skills: Skill[] = [
    { name: "HTML", level: "Advanced" },
    { name: "CSS", level: "Advanced" },
    { name: "JavaScript", level: "Intermediate" },
    { name: "Next.js", level: "Intermediate" },
    { name: "Figma", level: "85" }, // ✅ color property removed
    { name: "React", level: "Intermediate" },
    { name: "Bootstrap", level: "Advanced" },
    { name: "Tailwind CSS", level: "Intermediate" },
  ]; // ✅ array closed properly

  return (
    <section
      id="skills"
      className="section-padding bg-black relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-gray-800/20 to-gray-700/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-gradient-to-br from-gray-800/20 to-gray-700/20 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="relative z-10 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">My Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-gray-800/20 to-gray-700/20 backdrop-blur-sm rounded-2xl border border-white/10 shadow-md hover:scale-105 hover:border-professional-blue/50 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold">{skill.name}</h3>
              <p className="text-gray-400">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
