import { Box, Button, Slider } from "@mui/material";
import { useState } from "react";

const elementButtonProperties = {
    17: {
        name: 'Ash',
        color: [160, 155, 155, 255],
        hidden: true
    },
    16: {
        name: 'Ablaze Charcoal',
        color: [50, 50, 50, 255],
        hidden: true
    },
    15: {
        name: 'Ablaze Plant',
        color: [140, 50, 1, 255],
        hidden: true
    },
    14: {
        name: 'Purple Petal',
        color: [85, 10, 100, 255],
        hidden: true
    },
    13: {
        name: 'Pink Petal',
        color: [250, 180, 195, 255],
        hidden: true
    },
    12: {
        name: 'Blue Petal',
        color: [75, 105, 180, 255],
        hidden: true
    },
    11: {
        name: 'Yellow Petal',
        color: [230, 195, 20, 255],
        hidden: true
    },
    10: {
        name: 'Red Petal',
        color: [150, 5, 20, 255],
        hidden: true
    },
    9: {
        name: 'Flower Stem',
        color: [30, 70, 20, 255],
        hidden: true
    },
    8: {
        name: 'Growing Flower',
        color: [155, 120, 80, 255],
        hidden: true
    },
    7: {
        name: 'Seed',
        color: [140, 155, 90, 255],
        hidden: false
    },
    6: {
        name: 'Dirt',
        color: [110, 80, 60, 255],
        hidden: false
    },
    5: {
        name: 'Fire',
        color: [225, 90, 35, 255],
        hidden: false
    },
    4: {
        name: 'Oil',
        color: [25, 50, 25, 255],
        hidden: false
    },
    3: {
        name: 'Rock',
        color: [105, 105, 105, 255],
        hidden: false
    },
    2: {
        name: 'Water',
        color: [30, 130, 190, 255],
        hidden: false
    },
    1: {
        name: 'Sand',
        color: [190, 180, 130, 255],
        hidden: false
    },
    0: {
        name: 'Erase',
        color: [230, 230, 240, 255],
        hidden: false
    }
}

const ElementButtons = ({ setSelectedElement }) => {
    const [selectedButton, setSelectedButton] = useState('1');
    const buttonArray = [];

    for (const id in elementButtonProperties) {
        const element = elementButtonProperties[id];
        if (!element.hidden) {
            const color = element.color;
            const bgColor = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3]})`;
            const lum = 1 - (0.299 * color[0] + 0.587 * color[1] + 0.114 * color[2]) / 255;
            const fontColor = lum < 0.5 ? 'black' : 'white';

            const updateSelectedElement = () => {
                setSelectedButton(id);
                setSelectedElement(id);
            }

            buttonArray.push(
                <Button
                    variant="contained"
                    size="medium"
                    disableElevation
                    sx={{
                        textTransform: 'none',
                        backgroundColor: bgColor,
                        color: fontColor,
                        borderRadius: 0,
                        whiteSpace: 'nowrap',
                        outline: id === selectedButton ? '3px solid #808080' : 'none',
                    }}
                    onClick={updateSelectedElement}
                    key={id}
                >
                    {element.name}
                </Button>
            );
        }
    }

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
            {buttonArray}
        </Box>
    );
};

export default ElementButtons;