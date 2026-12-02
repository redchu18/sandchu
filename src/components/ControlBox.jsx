import { Box, Slider, Typography } from '@mui/material';
import ElementButtons from './ElementButtons';
import ControlButtons from './ControlButtons';
import { useState } from 'react';

function ControlBox({ setSelectedElement, setGamePaused, colorGridRef, mouseRef }) {
    const [penSize, setPenSize] = useState(10);

    const handleSliderChange = (event, newValue) => {
        setPenSize(newValue);
        mouseRef.current.size = newValue;
        console.log(newValue);
    };

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column"
            }}
        >
            <ControlButtons setGamePaused={setGamePaused} colorGridRef={colorGridRef} />
            <ElementButtons setSelectedElement={setSelectedElement} />

            <Box
                sx={{
                    width: "max-content",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "270px",
                }}
            >
                <Typography
                    variant="caption2"
                    noWrap
                >
                    Pen Size
                </Typography>
                <Slider
                    min={1}
                    max={20}
                    value={penSize}
                    onChange={handleSliderChange}
                    sx={{
                        width: "200px"
                    }}
                />
            </Box>
        </Box>
    );
}

export default ControlBox;