import { Link } from 'react-router-dom';
import SolarSystemScene from './SolarSystemScene';
import { useAuth } from '../context/AuthContext';

const Hero = () => {
    const { user } = useAuth();

    return (
        <section id="home" className="relative px-8 lg:px-24 py-24 overflow-visible z-10">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                <div className="w-full lg:w-1/2 flex flex-col gap-8 reveal active">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 w-fit">
                        <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping"></span>
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-primary font-label">Early Years Education</span>
                    </div>
                    <h1 className="text-7xl lg:text-[100px] font-black text-on-surface dark:text-white leading-[0.9] text-editorial-tight font-headline">
                        Fun Learning <br /><span className="text-primary inline-block">Starts Here</span>
                    </h1>
                    <p className="text-xl text-on-surface/60 dark:text-white/60 leading-relaxed max-w-xl font-medium">
                        Unlock your child's potential with playful 3D adventures, immersive puzzles, and creative activities designed for the digital generation.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        {user ? (
                            <Link to="/dashboard" className="px-12 py-6 rounded-full bg-primary text-white font-black text-xl glow-button flex items-center justify-center">
                                Open Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to="/dashboard" className="px-12 py-6 rounded-full bg-primary text-white font-black text-xl glow-button flex items-center justify-center">
                                    Join Journey
                                </Link>
                                <Link to="/signup" className="px-12 py-6 rounded-full bg-white dark:bg-white/10 dark:backdrop-blur-xl text-primary font-black text-xl border-2 border-primary/20 hover:border-primary transition-all flex items-center justify-center">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* Solar system scene — right side */}
                <div className="w-full lg:w-1/2 reveal">
                    <SolarSystemScene className="w-full" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
