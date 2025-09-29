import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import type { Book } from './types';

interface Props {
  open: boolean;
  initial?: Partial<Book>;
  onClose: () => void;
  onSubmit: (data: {
    id?: string;
    title: string;
    author: string;
    year: number;
    category: string;
  }) => void;
}

const BookForm: React.FC<Props> = ({ open, initial = {}, onClose, onSubmit }) => {
  const [title, setTitle] = useState(initial.title ?? '');
  const [author, setAuthor] = useState(initial.author ?? '');
  const [year, setYear] = useState(initial.year ?? new Date().getFullYear());
  const [category, setCategory] = useState(initial.category ?? '');

  const [error, setError] = React.useState<Record<string, string>>({});

  const validate = () => {
    const newError: Record<string, string> = {};
    if(!title.trim()){
      newError.title = "Title không được để trống"
    }
    if(!author.trim()){
      newError.author = "Author không được để trống"
    }
    if(year === 0){
      newError.year = "Năm không được trống"
    }
    if(!category.trim()){
      newError.category = "Category không được để trống"
    }
    return newError
  }

  useEffect(() => {
    setTitle(initial.title ?? '');
    setAuthor(initial.author ?? '');
    setYear(initial.year ?? new Date().getFullYear());
    setCategory(initial.category ?? '');
    setError({});
  }, [initial, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newError = validate();
    if(Object.keys(newError).length > 0){
      setError(newError);
      return
    }
    onSubmit({ id: initial.id, title, author, year: Number(year), category });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? 'Edit Book' : 'Add Book'}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            error={!!error.title}
            helperText={error.title}
          />
          <TextField
            label="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            fullWidth
            error={!!error.author}
            helperText={error.author}

          />
          <TextField
            label="Year"
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            fullWidth
            error={!!error.year}
            helperText={error.year}

          />
          <TextField
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
            error={!!error.category}
            helperText={error.category}

          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default BookForm;
