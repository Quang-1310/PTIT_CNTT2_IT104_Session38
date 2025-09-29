import React, { useEffect, useMemo, useState } from 'react';

import type { Book } from './components/types';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import BookSearchSortFilter from './components/BookSearchSortFilter';
import { Button } from '@mui/material';
import { useAppDispatch, useAppSelector } from './hook/customeHook';
import type { RootState } from './store';
import { addBook, deleteBook, editBook, getAllBook } from './apis/bookeAPI';

const App: React.FC = () => {
  const {data, status} = useAppSelector((state: RootState) => state.bookSlice);
  const [isLoading] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const [openForm, setOpenForm] = useState(false);


  const [editing, setEditing] = useState<Partial<Book> | undefined>();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'title' | 'year'>('title');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    dispatch(getAllBook());
  }, [dispatch])

  const categories = useMemo(
    () => Array.from(new Set(data.map((b) => b.category))).sort(),
    [data],
  );

  console.log(status);
  
  const handleSubmit = (data: {
    id?: string;
    title: string;
    author: string;
    year: number;
    category: string;
  }) => {
    if(editing?.id){
      const updateBook: Book = {
        id: editing.id,
        title: data.title,
        author: data.author,
        year: data.year,
        category: data.category
      };
      dispatch(editBook(updateBook));
    }
    else{
      const newBook: Book = {
        id: Date.now().toString(),
        title: data.title,
        author: data.author,
        year: data.year,
        category: data.category
      }
      dispatch(addBook(newBook))      
    }
    setOpenForm(false);
  };

  const handleDelete = (id: string) => {
    const confirm = window.confirm("Bạn có chắc chắn muốn xoá sách không");
    if(confirm){
      dispatch(deleteBook(id))
    }
  }

  const filteredSorted = useMemo(() => {
    let out = data.slice();
    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter(
        (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q),
      );
    }
    if (category !== 'all') out = out.filter((b) => b.category === category);

    out.sort((a, b) => {
      if (sortBy === 'title') {
        const r = a.title.localeCompare(b.title);
        return sortDir === 'asc' ? r : -r;
      } else {
        const r = a.year - b.year;
        return sortDir === 'asc' ? r : -r;
      }
    });
    return out;
  }, [data, search, category, sortBy, sortDir]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">📚 Book Library Manager</h1>

      <Button
        variant="contained"
        onClick={() => {
          setEditing(undefined);
          setOpenForm(true);
        }}
      >
        Add Book
      </Button>

      <div className="mt-4">
        <BookSearchSortFilter
          search={search}
          category={category}
          sortBy={sortBy}
          sortDir={sortDir}
          categories={categories}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={(by, dir) => {
            setSortBy(by);
            setSortDir(dir);
          }}
          onClear={() => {
            setSearch('');
            setCategory('all');
            setSortBy('title');
            setSortDir('asc');
          }}
        />
      </div>

      {(status === "pending" || isLoading) && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(156, 163, 175, 0.7)", 
            zIndex: 50,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                border: "2px solid #3B82F6", 
                borderTopColor: "transparent", 
                borderRadius: "50%",
                width: "32px", 
                height: "32px", 
                animation: "spin 1s linear infinite",
              }}
            ></div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <BookList
          books={filteredSorted}
          onEdit={(b) => {
            setEditing(b);
            setOpenForm(true);
          }}
          onDelete={handleDelete}
        />
      </div>

      <BookForm
        open={openForm}
        initial={editing}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default App;
