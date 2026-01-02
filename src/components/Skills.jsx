
const Skills = () => {
    const technicalSkills = [
      { name: 'React.js', level: 'Advanced' },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'HTML5 & CSS3', level: 'Expert' },
      { name: 'Git & GitHub', level: 'Intermediate' },
      { name: 'Responsive Design', level: 'Expert' },
    ];
  
    const professionalSkills = [
      'Agile Methodology',
      'Problem Solving',
      'Team Collaboration',
      'UI/UX Principles',
      'Time Management',
      'Continuous Learning'
    ];
  
    return (
      <section id="skills" className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
            My <span className="text-blue-500">Skills</span>
          </h2>
  
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <div className="bg-gray-900/50 backdrop-blur-lg p-8 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center border-b border-gray-700 pb-4">
                Technical Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {technicalSkills.map((skill) => (
                  <div key={skill.name} className="flex flex-col group">
                    <span className="font-semibold text-gray-300 group-hover:text-blue-400 transition-colors">{skill.name}</span>
                    <span className="text-sm text-blue-500">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
  
            {/* Professional Skills */}
            <div className="bg-gray-900/50 backdrop-blur-lg p-8 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center border-b border-gray-700 pb-4">
                Professional Skills
              </h3>
              <ul className="space-y-3">
                {professionalSkills.map((skill) => (
                  <li key={skill} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default Skills;
