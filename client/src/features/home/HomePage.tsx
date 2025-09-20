import { Group } from "@mui/icons-material";
import { Box, Button, Paper, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import { Link } from "react-router";

const fallDown = keyframes`
    from {
        opacity: 0;
        transform: translateY(-100px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }`

export default function HomePage() {
    return (
        <Paper
        sx={{
            color: 'white', display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', alignContent: 'center', 
            justifyContent: 'center', height: '100vh',
            background: 'linear-gradient(-45deg, #23d5ab, #23a6d5)',
            overflow: 'hidden' // To ensure animations don't create scrollbars
        }}
        >
            <Box
            sx={{
                display: 'flex', alignItems: 'center', alignContent: 'center', color: 'white', gap: 3,
                // Apply animation to the entire header box
                animation: `${fallDown} 1s ease-out forwards`
            }}
            >
                <Group sx={{height: 110, width: 110}}/>
                <Typography variant="h1">Reactivities</Typography>
            </Box>
            <Typography 
                variant="h2"
                sx={{
                    // Apply animation with a slight delay to make it look better
                    opacity: 0, // Start as invisible
                    animation: `${fallDown} 1s ease-out 0.3s forwards`
                }}
            >
                Welcome to reactivites
            </Typography>
            <Button
                component={Link}
                to='/activities'
                size="large"
                variant="contained"
                sx={{
                    height: 80, 
                    borderRadius: 4, 
                    fontSize: '1.5rem',
                    backgroundColor: '#00897B', // A suitable dark teal color
                }}
            >
                Take me to the reactivities!
            </Button>
        </Paper>
    )
}















// import { Group } from "@mui/icons-material";
// import { Box, Button, Paper, Typography } from "@mui/material";
// import { Link } from "react-router";

// export default function HomePage() {
//     return (
//         <Paper
//         sx={{
//             color: 'white', display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', alignContent: 'center', 
//             justifyContent: 'center', height: '100vh',
//             backgroundImage:'linear-gradient(135deg, #182a73 0%, #218aae 69%, #20a7ac 89%)'
//             // backgroundImage: 'linear-gradient(135deg, #3a0ca3 0%, #7209b7 50%, #f72585 100%)'
//         }}
//         >
//             <Box
//             sx={{
//                 display: 'flex', alignItems: 'center', alignContent: 'center', color: 'white', gap: 3
//             }}
//             >
//                 <Group sx={{height: 110, width: 110}}/>
//                 <Typography variant="h1">Reactivities</Typography>
//             </Box>
//             <Typography variant="h2">Welcome to reactivites</Typography>
//             <Button
//             component={Link}
//             to='/activities'
//             size="large"
//             variant="contained"
//             sx={{height: 80, borderRadius: 4, fontSize: '1.5rem'}}
//             >
//                 Take me to the reactivities!
//             </Button>
//         </Paper>
//     )
// }
