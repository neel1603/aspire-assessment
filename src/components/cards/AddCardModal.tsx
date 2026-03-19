import { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material';

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 50;
const NAME_PATTERN = /^[a-zA-Z\s'-]+$/;

export function validateCardName(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) return 'Cardholder name is required';

  if (trimmed.length < NAME_MIN_LENGTH)
    return `Name must be at least ${NAME_MIN_LENGTH} characters`;

  if (trimmed.length > NAME_MAX_LENGTH)
    return `Name must be at most ${NAME_MAX_LENGTH} characters`;

  if (!NAME_PATTERN.test(trimmed))
    return 'Name can only contain letters, spaces, hyphens, and apostrophes';

  return null;
}

interface AddCardModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (name: string) => Promise<void>;
}

export default function AddCardModal({ open, onClose, onSubmit }: AddCardModalProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setName('');
      setError('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateCardName(name);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    await onSubmit(name.trim());
    setSubmitting(false);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="add-card-title"
      maxWidth="xs"
      fullWidth
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle id="add-card-title">Add new card</DialogTitle>
        <DialogContent>
          <TextField
            inputRef={inputRef}
            label="Cardholder name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            error={!!error}
            helperText={error}
            fullWidth
            margin="dense"
            autoComplete="off"
            inputProps={{ maxLength: NAME_MAX_LENGTH }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add card'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
