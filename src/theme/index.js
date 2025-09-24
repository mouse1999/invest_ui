const theme = {

    colors: {
    primary: '#6c5ce7',
    primaryDark: '#5649c0',
    secondary: '#00cec9',
    dark: '#2d3436',
    darkLight: '#636e72',
    light: '#f5f6fa',
    lightDark: '#dfe6e9',
    success: '#00b894',
    danger: '#d63031',
    warning: '#fdcb6e',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '32px',
    xl: '64px',
  },

  fontSizes: {
    xs: '0.75rem',  // 12px
    sm: '0.9rem', 
    md: '1rem',     // 16px
    lg: '1.25rem',  // 20px
    xl: '1.5rem',   // 24px
    xxl: '2.5rem',    // 32px
  },
  
  fonts: {
    main: `'Roboto', 'Helvetica Neue', sans-serif`,
    heading: `'Montserrat', sans-serif`,
  },

  effects: {
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    shadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    shadowHover: '0 10px 20px rgbsa(0, 0, 0, 0.15)',
  },
  lineHeights: {
    xs: '1.2',
    sm: '1.4',
    md: '1.6',
    lg: '1.8',
    xl: '2',
  },
  media: {
    mobileAndSmaller: `(max-width: 768px)`,
    tabletAndLarger: `(min-width: 769px)`,
    desktopAndLarger: `(min-width: 1024px)`,
    tabletAndSmaller: `(max-width: 1024px)`,
  },


}

export default theme