import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code2, Database, Brain } from 'lucide-react';
import { personalInfo, projects } from '../mockData';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';

const Home = () => {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    const sections = [heroRef.current, aboutRef.current, projectsRef.current];
    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob" />
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-400 dark:bg-cyan-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
            <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-green-300 dark:bg-green-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob animation-delay-4000" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Greeting */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full border border-blue-200 dark:border-cyan-500/30 shadow-lg">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Bem-vindo ao meu portfólio
              </span>
            </div>

            {/* Main Title */}
            <h1
              className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight"
              style={{
                animation: 'fadeInUp 0.8s ease-out',
                textShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}
            >
              Olá, eu sou{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
              {personalInfo.title}
            </p>
            <p className="text-xl text-blue-600 dark:text-cyan-400 font-medium">
              {personalInfo.subtitle}
            </p>

            {/* Description */}
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="#projects"
                className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                style={{
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden'
                }}
              >
                <span>Ver Projetos</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <Link
                to="/about"
                className="px-8 py-4 bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 border-2 border-blue-600 dark:border-cyan-400 rounded-full font-semibold hover:bg-blue-50 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-105 shadow-lg"
                style={{
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden'
                }}
              >
                Sobre Mim
              </Link>
            </div>

            {/* Tech Icons */}
            <div className="flex items-center justify-center space-x-8 pt-8 opacity-70">
              <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                <div className="p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Code2 className="w-8 h-8 text-blue-600 dark:text-cyan-400" />
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-400">Full Stack</span>
              </div>
              <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                <div className="p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Brain className="w-8 h-8 text-blue-600 dark:text-cyan-400" />
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-400">IA & ML</span>
              </div>
              <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                <div className="p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Database className="w-8 h-8 text-blue-600 dark:text-cyan-400" />
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-400">Dados</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full p-1">
            <div className="w-1.5 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mx-auto animate-scroll-down" />
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section
        ref={aboutRef}
        className="py-24 bg-white dark:bg-slate-900"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Sobre Mim
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 mx-auto rounded-full" />
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-800 dark:to-slate-800 rounded-3xl p-8 md:p-12 shadow-xl">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                {personalInfo.bio}
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center space-x-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full" />
                    <span>Formação Atual</span>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Pós-Graduação em <strong className="text-blue-600 dark:text-cyan-400">Inteligência Artificial</strong>
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                    Tecnólogo em Análise e Desenvolvimento de Sistemas
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center space-x-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full" />
                    <span>Especialização</span>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Desenvolvimento <strong className="text-blue-600 dark:text-cyan-400">Full Stack</strong> com foco em{' '}
                    <strong className="text-blue-600 dark:text-cyan-400">IA</strong> e{' '}
                    <strong className="text-blue-600 dark:text-cyan-400">Análise de Dados</strong>
                  </p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  <span>Saiba Mais</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        ref={projectsRef}
        className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-slate-950 dark:to-slate-900"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Meus Projetos
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Confira alguns dos projetos que desenvolvi, aplicando tecnologias modernas e soluções inovadoras
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 mx-auto rounded-full mt-4" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
