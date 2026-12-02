import { Box, Button } from "@mui/material"
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import { useState } from "react";

const ControlButtons = ({ setGamePaused, colorGridRef }) => {

    const [buttonGameStatePaused, setButtonGameStatePaused] = useState(false);

    return (
        <Box
            sx={{
                display: "flex",
                alignContent: "flex-start",
                flexWrap: "wrap",
                gap: 1,
                p: 0.5,
                pl: 0
            }}
        >
            {

                buttonGameStatePaused ?
                    <Button
                        onClick={() => {
                            setGamePaused(false);
                            setButtonGameStatePaused(false);
                        }}
                        startIcon={<PlayArrowIcon />}
                    >
                        Play
                    </Button> :
                    <Button
                        onClick={() => {
                            setGamePaused(true);
                            setButtonGameStatePaused(true);
                        }}
                        startIcon={<PauseIcon />}
                    >
                        Pause
                    </Button>
            }


            <Button
                onClick={() => {
                    colorGridRef.current.saveState();
                }}
            >
                Save
            </Button>

            <Button
                onClick={() => {
                    colorGridRef.current.loadSavedGrid();
                }}
            >
                Load
            </Button>

            <Button
                onClick={() => {
                    colorGridRef.current.resetGrid();
                }}
            >
                Clear All
            </Button>
        </Box>
    );
}

export default ControlButtons;