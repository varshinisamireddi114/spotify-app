import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock songs data with direct audio URLs
const mockSongs = [
  {
    key: "1",
    title: "Song One",
    subtitle: "Artist A",
    genre: "Pop",
    images: { coverart: "https://via.placeholder.com/100" },
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    key: "2",
    title: "Song Two",
    subtitle: "Artist B",
    genre: "Rock",
    images: { coverart: "https://via.placeholder.com/100" },
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    key: "3",
    title: "Song Three",
    subtitle: "Artist C",
    genre: "Jazz",
    images: { coverart: "https://via.placeholder.com/100" },
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    key: "4",
    title: "Song Four",
    subtitle: "Artist D",
    genre: "Hip-Hop",
    images: { coverart: "https://via.placeholder.com/100" },
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    key: "5",
    title: "Song Five",
    subtitle: "Artist E",
    genre: "Classical",
    images: { coverart: "https://via.placeholder.com/100" },
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
];

// Async thunk to simulate API fetch
export const fetchSongs = createAsyncThunk("songs/fetchSongs", async () => {
  return new Promise((resolve) => setTimeout(() => resolve(mockSongs), 500));
});

const songsSlice = createSlice({
  name: "songs",
  initialState: {
    list: [],
    status: "idle",
    error: null,
    currentSong: null,
  },
  reducers: {
    setCurrentSong: (state, action) => {
      state.currentSong = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { setCurrentSong } = songsSlice.actions;
export default songsSlice.reducer;