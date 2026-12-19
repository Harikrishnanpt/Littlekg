import React from 'react';
import { useLottie } from 'lottie-react';

const LottieAnimation = ({ url, animationData, className, loop = true, autoplay = true }) => {
    const [fetchedData, setFetchedData] = React.useState(null);

    React.useEffect(() => {
        if (url) {
            fetch(url)
                .then((res) => res.json())
                .then((json) => setFetchedData(json))
                .catch((err) => console.error("Error loading Lottie animation:", err));
        }
    }, [url]);

    const finalData = animationData || fetchedData;

    const { View } = useLottie({
        animationData: finalData || {},
        loop,
        autoplay,
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
    });

    if (!finalData) return <div className={className} />;

    return (
        <div className={className}>
            {View}
        </div>
    );
};

export default LottieAnimation;
