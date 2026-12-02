import { useRef, useEffect } from "react";
import renderFrame from '../gameLogic/renderFrame';
import { updateColorGrid, paintFromMouse } from '../gameLogic/updateColorGrid';
import ColorGrid from '../gameLogic/colorGrid';

function Canvas({
    selectedElementRef,
    gamePausedRef,
    colorGridRef,
    mouseRef
}) {
    if (!mouseRef.current) {
        mouseRef.current = {
            x: 0,
            y: 0,
            element: parseInt(selectedElementRef.current),
            size: 10,
            down: false
        }
    }

    const gridSize = { width: 256, height: 256 };
    if (!colorGridRef.current) {
        colorGridRef.current = new ColorGrid(gridSize.width, gridSize.height);
    }
    const colorGrid = colorGridRef.current;
    const canvasRef = useRef(null);
    const updateSelectedElement = () => {
        mouseRef.current.element = parseInt(selectedElementRef.current);
    }

    // Animation logic
    const animate = () => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        const canvasSize = { width: canvas.clientWidth, height: canvas.clientHeight };
        updateSelectedElement();

        renderFrame(context, colorGrid, canvasSize);
        if (!gamePausedRef.current) {
            updateColorGrid(colorGrid);
        }
        paintFromMouse(mouseRef.current, colorGrid);
        requestAnimationFrame(animate);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        // handle resize
        const setCanvasContext = () => {
            context.canvas.width = canvas.clientWidth;
            context.canvas.height = canvas.clientHeight;
            context.imageSmoothingEnabled = false;
        }
        window.addEventListener('resize', setCanvasContext);

        // handle mouseMove
        const updateMousePosition = (e) => {
            const rect = canvas.getBoundingClientRect();

            const canvasX = e.clientX - rect.left;
            const canvasY = e.clientY - rect.top;

            mouseRef.current.x = Math.floor((canvasX / rect.width) * gridSize.width);
            mouseRef.current.y = Math.floor((canvasY / rect.height) * gridSize.height);
        };
        canvas.addEventListener('mousemove', updateMousePosition);

        // handle mouseDown
        const updateMouseDown = () => {
            mouseRef.current.down = true;
        }
        canvas.addEventListener('mousedown', updateMouseDown);

        // handle mouseLeave and mouse up
        const updateMouseUp = () => {
            mouseRef.current.down = false;
        }
        canvas.addEventListener('mouseleave', updateMouseUp);
        canvas.addEventListener('mouseup', updateMouseUp);

        // begin animation
        context.canvas.width = canvas.clientWidth;
        context.canvas.height = canvas.clientHeight;
        context.imageSmoothingEnabled = false;
        requestAnimationFrame(animate);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                width: '100%',
                aspectRatio: '1 / 1',
                display: 'block',
                border: '1px solid #ccc'
            }}
        />
    );

}

export default Canvas;