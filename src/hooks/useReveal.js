import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useReveal = (dependencies = []) => {
    useEffect(() => {
        // Wait a small tick to ensure DOM React components are rendered
        const timeoutId = setTimeout(() => {
            
            // Standard Reveal (Slide up and fade in)
            gsap.utils.toArray('.reveal').forEach((el) => {
                gsap.fromTo(el, 
                    { opacity: 0, y: 50 },
                    { 
                        opacity: 1, 
                        y: 0, 
                        duration: 1, 
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%", // Trigger when top of element hits 85% of viewport
                            toggleActions: "play none none reverse" // Play on scroll down, reverse on scroll up past it
                        }
                    }
                );
            });

            // Reveal Zoom In
            gsap.utils.toArray('.reveal-zoom-in').forEach((el) => {
                gsap.fromTo(el, 
                    { opacity: 0, scale: 1.15, y: 30 },
                    { 
                        opacity: 1, 
                        scale: 1, 
                        y: 0, 
                        duration: 1.2, 
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });

            // Reveal Zoom Out
            gsap.utils.toArray('.reveal-zoom-out').forEach((el) => {
                gsap.fromTo(el, 
                    { opacity: 0, scale: 0.85 },
                    { 
                        opacity: 1, 
                        scale: 1, 
                        duration: 1.2, 
                        ease: "back.out(1.5)",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });

            // Reveal Left
            gsap.utils.toArray('.reveal-left').forEach((el) => {
                gsap.fromTo(el, 
                    { opacity: 0, x: -80 },
                    { 
                        opacity: 1, 
                        x: 0, 
                        duration: 1.2, 
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });

            // Reveal Right
            gsap.utils.toArray('.reveal-right').forEach((el) => {
                gsap.fromTo(el, 
                    { opacity: 0, x: 80 },
                    { 
                        opacity: 1, 
                        x: 0, 
                        duration: 1.2, 
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });

            // Refresh ScrollTrigger to account for dynamic DOM changes (like layout shifts)
            ScrollTrigger.refresh();

        }, 100);

        return () => {
            clearTimeout(timeoutId);
            // Kill explicitly created scroll triggers in this hook
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, dependencies);
};

export default useReveal;
