import React from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { personalInfo } from '../mockData';

const Footer = () => {
  const socialLinks = [
    { icon: Github, url: personalInfo.github, label: 'GitHub' },
    { icon: Linkedin, url: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: Instagram, url: personalInfo.instagram, label: 'Instagram' },
    { icon: Mail, url: `mailto:${personalInfo.email}`, label: 'Email' }
  ];

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo/Name */}
          <div className="text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
              {personalInfo.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {personalInfo.title}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-blue-600 dark:hover:bg-cyan-500 text-gray-700 dark:text-gray-300 hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  aria-label={social.label}
                  style={{
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden'
                  }}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Contact Info */}
          <div className="text-center space-y-2">
            <p className="text-gray-600 dark:text-gray-400">
              {personalInfo.email}
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              {personalInfo.location}
            </p>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-gray-200 dark:border-slate-800 w-full text-center">
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              © {new Date().getFullYear()} {personalInfo.name}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
