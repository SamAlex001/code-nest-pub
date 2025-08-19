import React from 'react';
import { Target, Heart, Zap, Users, Code2, Lightbulb, ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div>
            <Header />
            <AboutHero />
            {/* <OurStory /> */}
            <MissionValues />
            {/* <TeamSection /> */}
            {/* <CTASection /> */}
            <Footer />
        </div>
    )
}

export default About


// Hero Section
const AboutHero = () => {
    return (
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        About <span className="text-blue-500">CodeNest</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        We're building the future of code editing. A platform where developers can create,
                        collaborate, and innovate without limits.
                    </p>
                </div>
            </div>
        </section>
    );
};

// Our Story Section
const OurStory = () => {
    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                            Our Story
                        </h2>
                        <div className="space-y-6 text-gray-600 leading-relaxed">
                            <p>
                                CodeNest was born from a simple frustration: existing code editors were either too
                                complex for beginners or too limited for professionals. We believed there had to be
                                a better way.
                            </p>
                            <p>
                                Founded in 2023 by a team of passionate developers, CodeNest started as a weekend
                                project and quickly evolved into a comprehensive development platform. Our mission
                                was clear: create a code editor that adapts to you, not the other way around.
                            </p>
                            <p>
                                Today, CodeNest powers thousands of projects worldwide, from simple scripts to
                                enterprise applications. We're proud to be the platform where ideas become reality.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="bg-gray-100 rounded-lg p-8">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-blue-600 mb-2">2023</div>
                                    <div className="text-gray-600">Founded</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-green-600 mb-2">24k+</div>
                                    <div className="text-gray-600">Active Users</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
                                    <div className="text-gray-600">Projects</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-orange-600 mb-2">40+</div>
                                    <div className="text-gray-600">Languages</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Mission & Values Section
const MissionValues = () => {
    const values = [
        {
            icon: <Target className="h-8 w-8 text-blue-500" />,
            title: "Our Mission",
            description: "To democratize software development by providing powerful, accessible tools that enable anyone to build amazing applications."
        },
        {
            icon: <Heart className="h-8 w-8 text-red-500" />,
            title: "Developer First",
            description: "Every feature we build is designed with developers in mind. We listen to our community and iterate based on real feedback."
        },
        {
            icon: <Zap className="h-8 w-8 text-yellow-500" />,
            title: "Innovation",
            description: "We're constantly pushing the boundaries of what's possible in code editing, bringing cutting-edge features to your fingertips."
        },
        {
            icon: <Users className="h-8 w-8 text-green-500" />,
            title: "Community",
            description: "We believe in the power of collaboration. CodeNest is built by developers, for developers, with developers."
        },
        {
            icon: <Code2 className="h-8 w-8 text-purple-500" />,
            title: "Quality",
            description: "We're committed to delivering a reliable, fast, and intuitive experience that you can depend on for your most important projects."
        },
        {
            icon: <Lightbulb className="h-8 w-8 text-orange-500" />,
            title: "Simplicity",
            description: "Complex problems deserve elegant solutions. We strive to make powerful features accessible and easy to use."
        }
    ];

    return (
        <section className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Mission & Values
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        The principles that guide everything we do at CodeNest.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="mb-4">{value.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Team Section
const TeamSection = () => {
    const teamMembers = [
        {
            name: "Sam Alex",
            role: "Full Stack Developer",
            image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
            description: "Full-stack developer with 10+ years of experience building developer tools."
        },
    ];

    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Meet Our Team
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        The passionate individuals behind CodeNest, working to make development better for everyone.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="text-center group"
                        >
                            <div className="relative mb-6">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                                />
                                <div className="absolute inset-0 rounded-full bg-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                            <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                            <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// CTA Section
const CTASection = () => {
    return (
        <section className="bg-gray-900 text-white py-20 mb-[-25px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                    Ready to Start Building?
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                    Join thousands of developers who are already using CodeNest to bring their ideas to life.
                </p>
            </div>
        </section>
    );
};