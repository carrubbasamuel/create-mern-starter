import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  TextField,
  Typography,
} from '@mui/material';
import {
  useGetUsersQuery,
  useCreateUserMutation,
} from '../../api/apiSlice';

const UsersList = () => {
  const { data: users, isLoading, error } = useGetUsersQuery();
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    try {
      await createUser({ name, email, role: 'supplier' }).unwrap();
      setName('');
      setEmail('');
    } catch (err) {
      console.error('Errore creazione utente:', err);
    }
  };

  if (isLoading) {
    return <Typography>Caricamento fornitori...</Typography>;
  }

  if (error) {
    return <Typography color="error">Errore nel caricamento dati.</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Gestione Fornitori
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Nuovo fornitore
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={5}>
                <TextField
                  fullWidth
                  label="Nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={5}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={isCreating}
                >
                  {isCreating ? 'Salvataggio...' : 'Aggiungi'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Elenco fornitori
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <List>
            {users?.length === 0 && (
              <Typography color="text.secondary">
                Nessun fornitore presente.
              </Typography>
            )}
            {users?.map((user) => (
              <ListItem key={user._id} divider>
                <ListItemText
                  primary={user.name}
                  secondary={`${user.email} — Ruolo: ${user.role}`}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UsersList;
