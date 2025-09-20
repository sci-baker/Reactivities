import { Group} from "@mui/icons-material";
import { Box, AppBar,Toolbar,Typography, Container, MenuItem, CircularProgress } from "@mui/material";
import { NavLink } from "react-router";
import MenuItemLink from "../shared/components/MenuItemLink";
import { useStore } from "../../lib/hooks/useStore";
import { Observer } from "mobx-react-lite";
import { useAccount } from "../../lib/hooks/useAccount";
import UserMenu from "./UserMenu";

export default function NavBar() {
    const {uiStore} = useStore()
    const {currentUser} = useAccount()

    return  (
        <Box sx={{ flexGrow: 1 }}>
            {/* <AppBar position="static" sx={{backgroundImage: 'linear-gradient(135deg, #3a0ca3 0%, #7209b7 50%, #f72585 100%)'}}> */}
            <AppBar position="fixed" sx={{backgroundImage:'linear-gradient(-45deg, #23d5ab, #23a6d5)',
                
            }}>
            {/* <AppBar position="static" sx={{backgroundImage: 'linear-gradient(to right, #00bcd4, #3f0d3c)'}}> */}
            
            <Container maxWidth='xl'>
                <Toolbar sx={{display: 'flex', justifyContent: 'space-between'}}>
                    <Box>
                        <MenuItem 
                        component={NavLink} to='/'
                        sx={{display: 'flex', gap: 2,
                        }}>
                            <Group fontSize="large" sx={{ color: 'white' }}/>
                            <Typography variant="h4" fontWeight='bold' sx={{ position:'relative', color: 'white' }}
                            // sx={{
                            //     background: 'linear-gradient(90deg, #ff6ec4, #7873f5, #4ADEDE)',
                            //     WebkitBackgroundClip: 'text',
                            //     WebkitTextFillColor: 'transparent',
                            //     display: 'inline-block',
                            // }}
                            >Reactivities</Typography>
                        <Observer>
                                {() => uiStore.isLoading ? (
                                        <CircularProgress
                                            size={20}
                                            thickness={7}
                                            sx={{
                                                color: 'white',
                                                position: 'absolute',
                                                top: '30%',
                                                left: '105%'
                                            }}
                                        />
                                    ) : null}
                        </Observer>
                        </MenuItem>
                    </Box>
                    <Box sx={{display: 'flex'}} >
                        <MenuItemLink to='/activities'>
                            Activities
                        </MenuItemLink>
                        <MenuItemLink to='/counter'>
                            Counter
                        </MenuItemLink>
                        <MenuItemLink to='/errors'>
                            Errors
                        </MenuItemLink>
                    </Box>
                    <Box display='flex' alignItems='center'>
                        {currentUser ? (
                            <UserMenu />
                        ):(
                            <>
                                <MenuItemLink to='/login'>Login</MenuItemLink>
                                <MenuItemLink to='/register'>Register</MenuItemLink>
                            </>
                        )}
                    </Box>
                </Toolbar>
            </Container>

          

            </AppBar>
        </Box>
    )
}



// import { Group } from "@mui/icons-material";
// import { Box, AppBar, Toolbar, Typography, Container, MenuItem, LinearProgress } from "@mui/material";
// import { NavLink } from "react-router"; 
// import MenuItemLink from "../shared/components/MenuItemLink";
// import { useStore } from "../../lib/hooks/useStore";
// import { Observer } from "mobx-react-lite";

// export default function NavBar() {
//     const { uiStore } = useStore();

//     return (
//         <Box sx={{ flexGrow: 1 }}>
//             <AppBar 
//                 position="static" 
//                 sx={{
//                     background: 'linear-gradient(-45deg, #23d5ab, #23a6d5)',
//                     position: 'relative',
//                     boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)'
//                 }}
//             >
//                 <Container maxWidth='xl'>
//                     <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                         <Box>
//                             <MenuItem 
//                                 component={NavLink} to='/'
//                                 sx={{ 
//                                     display: 'flex', 
//                                     gap: 2, 
//                                     // لإزالة تأثير اللون عند مرور الماوس
//                                     '&:hover': { backgroundColor: 'transparent' }
//                                 }}
//                             >
//                                 <Group fontSize="large" sx={{ color: 'white' }} />
//                                 <Typography 
//                                     variant="h4" 
//                                     fontWeight='bold'
//                                     sx={{ color: 'white' }} // التأكد من أن لون النص أبيض
//                                 >
//                                     Reactivities
//                                 </Typography>
//                             </MenuItem>
//                         </Box>
//                         <Box sx={{ display: 'flex' }}>
//                             <MenuItemLink to='/activities'>
//                                 Activiteos
//                             </MenuItemLink>
//                             <MenuItemLink to='/createActivity'>
//                                 Create Activity
//                             </MenuItemLink>
//                             <MenuItemLink to='/counter'>
//                                 Counter
//                             </MenuItemLink>
//                         </Box>
//                         <MenuItem sx={{ color: 'white' }}>
//                             User Menu
//                         </MenuItem>
//                     </Toolbar>
//                 </Container>

//                 <Observer>
//                     {() => uiStore.isLoading ? (
//                         <LinearProgress
//                             color="inherit" // استخدام inherit ليأخذ لونًا أبيض شفافًا
//                             sx={{
//                                 position: 'absolute',
//                                 bottom: 0,
//                                 left: 0,
//                                 right: 0,
//                                 height: 4
//                             }}
//                         />
//                     ) : null}
//                 </Observer>
//             </AppBar>
//         </Box>
//     );
// }