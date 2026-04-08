"use client";

import { useState } from "react";
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  description: string;
  githubUrl: string;
  demoUrl?: string;
}

export function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "Blood Heroes – Blood Donation Platform",
      description:
        "A full-stack blood donation platform using React.js and Firebase. Features a responsive UI from Figma designs, an Admin Dashboard with role-based access, CRUD operations, and real-time database analytics.",
      githubUrl: "https://github.com/AddanAjmalKhan/thebloodheroes"
    },
    {
      title: "HEALBOT – AI Virtual Therapist",
      description:
        "An AI-powered virtual therapist web application for OCD and insomnia. Integrates CBT-based therapy modules, mood tracking, and session progress with an accessible, engaging React interface.",
      githubUrl: "https://github.com/qanitayounas/HealBot"
    },
    {
      title: "Role-Based CRM Dashboard",
      description:
        "A comprehensive dashboard platform with Admin, Client, and Employee panels. Features real-time KPIs, analytics, project tracking, and collaboration tools with a modern, fully responsive UI.",
      githubUrl: "#"
    },
    {
      title: "AI-Driven Fashion Assistant (FashionBot)",
      description:
        "A trend-based outfit recommendation chatbot built with React, Flask, and LangChain. Integrates Kaggle datasets to deliver personalized styling tips and data-driven fashion insights.",
      githubUrl: "https://github.com/AddanAjmalKhan/FashionBot"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-700 mb-4">
            Portfolio
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A selection of my recent work showcasing expertise in web development, AI, and UI/UX
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="w-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-xl text-gray-900">{project.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
              </CardContent>

              <CardFooter className="pt-0">
                <div className="flex gap-3 w-full">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View Code
                    </a>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
