import { GraduationCap, Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Education = () => {
    return (
        <section id="education" className="py-20 relative z-10">
            <div className="container mx-auto px-6 max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
                    <span className="text-blue-500">Education</span> & Training
                </h2>

                <div className="space-y-8">
                    {/* Education Item 1 */}
                    <div className="flex flex-col md:flex-row gap-6 items-start p-6 bg-gray-900/50 backdrop-blur-lg rounded-2xl border-l-4 border-blue-500 shadow-lg hover:bg-gray-800/50 transition-colors">
                        <div className="p-4 bg-gray-800 rounded-full shadow-inner text-blue-400 shrink-0">
                            <GraduationCap size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Setec Institute</h3>
                            <p className="text-blue-400 font-medium mb-2">Bachelor's Degree in Computer Science (Approx.)</p>
                            <p className="text-gray-400">
                                Focused on software engineering principles, database management, and system architecture.
                            </p>
                        </div>
                    </div>

                    {/* Education Item 2 */}
                    <div className="flex flex-col md:flex-row gap-6 items-start p-6 bg-gray-900/50 backdrop-blur-lg rounded-2xl border-l-4 border-purple-500 shadow-lg hover:bg-gray-800/50 transition-colors">
                        <div className="p-4 bg-gray-800 rounded-full shadow-inner text-purple-400 shrink-0">
                            <Code2 size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Above & Beyond School</h3>
                            <p className="text-purple-400 font-medium mb-2">Intensive Web Development Training</p>
                            <p className="text-gray-400">
                                Rigorous bootcamp-style training specializing in modern front-end technologies including React, Tailwind CSS, and Advanced JavaScript.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

import { Code2 } from 'lucide-react'; // Fix missing import for Education

const Contact = () => {
  return (
    <footer id="contact" className="bg-gray-950 text-white py-12 border-t border-gray-900 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">Sok Kimsour</h3>
            <p className="text-gray-400">Building digital experiences that matter.</p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="p-3 bg-gray-900 rounded-full hover:bg-blue-600 hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-all">
              <Github size={24} />
            </a>
            <a href="#" className="p-3 bg-gray-900 rounded-full hover:bg-blue-600 hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-all">
              <Linkedin size={24} />
            </a>
            <a href="mailto:contact@example.com" className="p-3 bg-gray-900 rounded-full hover:bg-blue-600 hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-all">
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-900 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 text-gray-500 hover:text-cyan-400 transition-colors">
                <Mail size={18} />
                <span>kimsour@example.com</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 text-gray-500 hover:text-cyan-400 transition-colors">
                <Phone size={18} />
                <span>+855 12 345 678</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 text-gray-500 hover:text-cyan-400 transition-colors">
                <MapPin size={18} />
                <span>Phnom Penh, Cambodia</span>
            </div>
        </div>

        <div className="text-center text-gray-600 text-sm mt-12">
          &copy; {new Date().getFullYear()} Sok Kimsour. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export { Education, Contact };
