import {
    Code2,
    Zap,
    Globe,
    Wifi,
    Users,
    Terminal
} from 'lucide-react';

const FeaturesSection = () => {
    const features = [
        {
            icon: <Zap className="h-8 w-8 text-blue-500" />,
            title: "Real-time Code Editing",
            description: "Experience lightning-fast editing with live syntax highlighting, auto-completion, and instant error detection."
        },
        {
            icon: <Globe className="h-8 w-8 text-green-500" />,
            title: "Multiple Languages",
            description: "Support for 40+ programming languages including JavaScript, Python, Go, Rust, and more."
        },
        {
            icon: <Wifi className="h-8 w-8 text-purple-500" />,
            title: "Offline Mode",
            description: "Keep coding even without internet. Your work syncs automatically when you're back online."
        },
        {
            icon: <Users className="h-8 w-8 text-orange-500" />,
            title: "Collaboration Tools",
            description: "Real-time collaborative editing, shared workspaces, and integrated chat for seamless teamwork."
        },
        {
            icon: <Terminal className="h-8 w-8 text-cyan-500" />,
            title: "Integrated Terminal",
            description: "Full-featured terminal with custom themes, multiple sessions, and seamless command execution."
        },
        {
            icon: <Code2 className="h-8 w-8 text-pink-500" />,
            title: "Smart IntelliSense",
            description: "AI-powered code suggestions, refactoring tools, and intelligent debugging assistance."
        }
    ];

    return (
        <section id="features" className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Powerful Features for Modern Developers
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Everything you need to code, collaborate, and create amazing applications.
                        Built by developers, for developers.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;