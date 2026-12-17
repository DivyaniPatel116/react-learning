import { createTheme } from "@mui/material";
// import { lime, purple } from '@mui/material/colors';

const theme = createTheme({
    palette: {
        // primary: lime,
        // secondary: purple,
        primary: {
            main: '#8025da',
            light: '#008000',
            dark: '#000000',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#E0C2FF',
            light: '#F5EBFF',
            dark: '#F5EBFF',
            contrastText: '#47008F',
        },
        tertiary: {
            main: '#47008F',
            light: '#E0C2FF',
            dark: '#F5EBFF',
            contrastText: '#ffffff',
        },
        customColor: {
            main: '#008000',
            contrastText: '#ffffff',
        },
        background: {
            default: '#000000'
        }
    },
    typography: {
        htmlFontSize: 10,
        // fontSize: 14,
        h1: {
            fontSize: '2rem',
            fontWeight: 700,
        },
        h2: {
            fontSize: '1.8rem',
            fontWeight: 700,
        },
        body1: {
            fontSize: '1.6rem',
        },
    },
    spacing: 4,
    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            md: 900,
            lg: 1200,
            xl: 1536,
        },
    },
    components: {
        MuiButtonBase: {
            defaultProps: {
                disableRipple: true,
            }
        },
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: '#f4f4f4',
                    fontFamily: '"Roboto", serif',
                    // fontSize: 16,
                },
            }
        },
        MuiSnackbarContent: {
            styleOverrides: {
                root: {
                    backgroundColor: '#E0C2FF',
                    color: '#47008F',
                },
            }
        },
        MuiListItem: {
            styleOverrides: {
                root: {
                    backgroundColor: '#E0C2FF',
                    borderRadius: '1rem',
                    marginBottom: '1rem',
                },
            },
        },
        MuiListItemIcon: {
            styleOverrides: {
                root: {
                    minWidth: 'unset',
                    borderRadius: '100%',
                    background: '#8025da'
                }
            }
        }
    }
})

export default theme;