import { Box, Card, Link, Typography } from "@mui/material";
import Canvas from "./Canvas";
import ControlBox from "./ControlBox";
import { useRef } from "react";

const GameContainer = () => {
    const selectedElementRef = useRef(1); // The default selected element is 1
    const setSelectedElement = (element) => {
        selectedElementRef.current = element;
    }

    const gamePausedRef = useRef(false); // The default state is false
    const setGamePaused = (state) => {
        gamePausedRef.current = state;
    }

    const mouseRef = useRef(null);

    const colorGridRef = useRef(null);

    return (
        <Card
            sx={{
                width: "95%",
                maxWidth: "940px",
                p: 2,
                bgcolor: "#f8f7f3", 
                borderRadius: 3,
                boxShadow: 3, 
                mb: 2, 
            }}
        >
            <Box
                align="center"
                sx={{ 
                    width: "100%",
                    pb: 1 
                }}
            >
                <Typography
                    variant="h3"
                    component="h1"
                >
                    Sandchu
                </Typography>
                <Typography
                    variant="body2"
                >
                    A falling sand game.
                </Typography>
                <Link 
                    href={"https://github.com/redchu18/sandchu"} 
                    variant="body2"
                    rel="noopener noreferrer"
                    target="_blank"
                >
                    {"github.com/redchu18/sandchu"}
                </Link>
            </Box>
            <Canvas 
                selectedElementRef={selectedElementRef} 
                gamePausedRef={gamePausedRef} 
                colorGridRef={colorGridRef}
                mouseRef={mouseRef}
            />
            <ControlBox 
                setSelectedElement={setSelectedElement} 
                setGamePaused={setGamePaused}
                colorGridRef={colorGridRef}
                mouseRef={mouseRef}
            />
        </Card>
    )
}

export default GameContainer;