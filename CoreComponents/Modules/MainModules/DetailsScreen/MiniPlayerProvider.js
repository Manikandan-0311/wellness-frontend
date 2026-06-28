import React, { createContext, useContext, useState } from "react";
const MiniPlayerContext = React.createContext({
    isMiniPlayerVisible: false,
    setMiniPlayerVisible: () => { },
    isPaused: false,
    setPaused: () => { },
    videoUri: () => { },
    setVideoUri: () => { },
});

export const MiniPlayerProvider = ({ children }) => {
    const [isMiniPlayerVisible, setMiniPlayerVisible] = useState(false);
    const [isPaused, setPaused] = useState(false);
    const [videoUri, setVideoUri] = useState('');

    return (
        <MiniPlayerContext.Provider
            value={{
                isMiniPlayerVisible,
                setMiniPlayerVisible,
                isPaused,
                setPaused,
                videoUri,
                setVideoUri,
            }}
        >
            {children}
        </MiniPlayerContext.Provider>
    );
};

export const useMiniPlayer = () => useContext(MiniPlayerContext);
