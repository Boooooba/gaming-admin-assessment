import {
  AppBar,
  Box,
  Breadcrumbs,
  Divider,
  Drawer,
  Link,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import { Link as RouterLink, NavLink, Outlet, useMatches } from 'react-router-dom';
import { featureRegistry } from '../featureRegistry';
import { Dashboard as DashboardIcon } from '@mui/icons-material';

const DRAWER_WIDTH = 240;

interface Match {
  id: string;
  pathname: string;
  params: Record<string, string | undefined>;
  data: unknown;
  handle: unknown;
}

export function RootLayout() {
  const matches = useMatches() as Match[];

  const breadcrumbs = matches
    .filter((m) => m.handle && typeof (m.handle as { crumb?: unknown }).crumb !== 'undefined')
    .map((m) => {
      const handle = m.handle as { crumb: string | ((params: Record<string, string | undefined>) => string) };
      return {
        label: typeof handle.crumb === 'function' ? handle.crumb(m.params) : handle.crumb,
        pathname: m.pathname,
      };
    });

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        <Toolbar>
          <Typography variant="h6" fontWeight={700} color="primary">
            Gaming Admin
          </Typography>
        </Toolbar>
        <Divider />
        <List dense>
          <ListItemButton component={NavLink} to="/" end>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
          <Divider sx={{ my: 1 }} />
          {featureRegistry.map((feature) => (
            <ListItemButton
              key={feature.path}
              component={NavLink}
              to={`/${feature.path}`}
              sx={{
                '&.active': {
                  bgcolor: 'primary.50',
                  color: 'primary.main',
                  '& .MuiListItemIcon-root': { color: 'primary.main' },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <feature.Icon />
              </ListItemIcon>
              <ListItemText primary={feature.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: 'background.paper',
            borderBottom: '1px solid',
            borderColor: 'divider',
            color: 'text.primary',
          }}
        >
          <Toolbar sx={{ minHeight: '56px !important' }}>
            {breadcrumbs.length > 0 && (
              <Breadcrumbs aria-label="breadcrumb">
                <Link component={RouterLink} to="/" underline="hover" color="inherit">
                  Home
                </Link>
                {breadcrumbs.map((crumb, i) =>
                  i < breadcrumbs.length - 1 ? (
                    <Link
                      key={crumb.pathname}
                      component={RouterLink}
                      to={crumb.pathname}
                      underline="hover"
                      color="inherit"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <Typography key={crumb.pathname} color="text.primary" fontWeight={600}>
                      {crumb.label}
                    </Typography>
                  )
                )}
              </Breadcrumbs>
            )}
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flexGrow: 1, p: 3, bgcolor: 'background.default' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
