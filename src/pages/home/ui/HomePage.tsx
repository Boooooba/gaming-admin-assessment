import { Box, Card, CardActionArea, CardContent, Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { featureRegistry } from '@/app/router/featureRegistry';
import { PageHeader } from '@/shared/ui/components/PageHeader';

export function HomePage() {
  const navigate = useNavigate();
  return (
    <Box>
      <PageHeader
        title="Gaming Admin Panel"
        subtitle="Manage your gaming features from one place"
      />
      <Grid container spacing={3}>
        {featureRegistry.map((feature) => (
          <Grid item xs={12} sm={6} md={4} key={feature.path}>
            <Card>
              <CardActionArea onClick={() => navigate(`/${feature.path}`)}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 3 }}>
                  <feature.Icon sx={{ fontSize: 48, color: 'primary.main' }} />
                  <Box>
                    <Typography variant="h6">{feature.label}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Manage {feature.label.toLowerCase()} configurations
                    </Typography>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
