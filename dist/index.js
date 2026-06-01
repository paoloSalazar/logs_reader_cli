import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { render, Text, Box } from 'ink';
function LogReader() {
    return (_jsxs(Box, { children: [_jsx(Text, { children: "Log Reader App" }), _jsx(Text, { children: "Terminal version using React Ink" })] }));
}
// Render the component
render(_jsx(LogReader, {}));
