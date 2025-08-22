import { useEffect, useState } from 'react';

export const StarBackground = () => {
    // id, x, y, size, opacity, animationDuration   
    const [stars, setStars] = useState([]);
    // id, x, y, size, delay, animationDuration  
    const [meteors, setMeteors] = useState([]);
// Star effect
    useEffect(() => {
        generateStars();
        generateMeteors();

        const handleResize = () => {
            generateStars();
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    const generateStars = () => {
        const numberOfStars = Math.floor(window.innerWidth * window.innerHeight / 10000);
        const newStars = [];

        for (let i = 0; i < numberOfStars; i++) {

            newStars.push({ 
                
             id : i,
             x : Math.random() * 100,
             y : Math.random() * 100,
             size : Math.random() * 3 + 1, // Star size between 1 and 3
             opacity : Math.random() * 0.5 + 0.5, // Opacity between 0.5 and 1
             animationDuration : Math.random() * 4 + 2, // Animation duration between 5 and 10 seconds
            }
            );
        }
        setStars(newStars);
    }
// Meteor effect


    const generateMeteors = () => {
        const numberOfMeteors = 4;
        const newMeteors = [];

        for (let i = 0; i < numberOfMeteors; i++) {
            const id = i;
            const x = Math.random() * 100;
            const y = Math.random() * 20 ;
            const size = Math.random() * 2 + 1; // Star size between 1 and 3
            const delay = Math.random() * 15; // Opacity between 0.5 and 1
            const animationDuration = Math.random() * 3 + 3; // Animation duration between 5 and 10 seconds
            newMeteors.push({ id, x, y, size , delay, animationDuration});
        }
        setMeteors(newMeteors);
    }
    return <div className='fixed inset-0 overflow-hidden pointer-events-none z-0'>

        {stars.map((star) => (
            <div key={star.id} className='star animate-pulse-subtle' style={{
                width: star.size + "px",
                height: star.size + "px",
                left: star.x + "%",
                top: star.y + "%",
                opacity: star.opacity,
                animationDuration: star.animationDuration + "s",
            }} />
        ))}
        {meteors.map((meteor) => (
            <div key={meteor.id} className='meteor animate-meteor' style={{
                width: meteor.size * 50 + "px",
                height: meteor.size  * 2 + "px",
                left: meteor.x + "%",
                top: meteor.y + "%",
                animationDelay: meteor.delay + "s",
                animationDuration: meteor.animationDuration + "s",
                opacity: 0, // Hide initially
            }} />
        ))}
    </div>
};
export default StarBackground;