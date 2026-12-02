import React from 'react';
import ReactDOM from 'react-dom/client';
import GameContainer from './components/GameContainer';
import { Box, createTheme, GlobalStyles, responsiveFontSizes, ThemeProvider } from '@mui/material';

// https://mui.com/material-ui/customization/theming/
const theme = responsiveFontSizes(
    createTheme(
        {
            palette: {
                primary: { main: "#4F46E5" },
                secondary: { main: "#14B8A6" },
                background: { default: "#f4f3ee" },
            },
            typography: {
                fontFamily: "Inter",
                fontSize: 16
            },
            components: {
                MuiButton: {
                    defaultProps: {
                        variant: 'contained',
                        size: 'medium',
                        disableElevation: true,
                    },
                    styleOverrides: {
                        root: {
                            textTransform: 'none',
                            borderRadius: 0,
                            whiteSpace: 'nowrap',
                            color: "black",
                            backgroundColor: "#E6E6F0"
                        },
                    },
                }
            }
        }
    )
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ThemeProvider theme={theme}>
        {/* {import.meta.env.DEV && (
            <GlobalStyles styles={{ "*": { outline: "1px solid red" } }} />
        )} */}
        <React.StrictMode>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "column",
                    justifyContent: "center"
                }}
            >
                <GameContainer />
            </Box>

        </React.StrictMode>
    </ThemeProvider>

);
