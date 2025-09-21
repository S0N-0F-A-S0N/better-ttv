import React, { useState, useEffect, useCallback } from 'react';
import { Modal, TextInput, SimpleGrid, Loader, Box, Text, Center } from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';

// This is a public, rate-limited API key from Giphy's developer documentation.
// Using this for a better out-of-the-box user experience.
const GIPHY_API_KEY = 'dc6zaTOxFJmzC';

interface GifModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGifSelect: (url: string) => void;
}

interface GiphyResult {
  id: string;
  images: {
    fixed_width: { url: string };
  };
  url: string;
}

function GifModal({ isOpen, onClose, onGifSelect }: GifModalProps) {
  const [search, setSearch] = useState('');
  const [debouncedSearch] = useDebouncedValue(search, 300);
  const [gifs, setGifs] = useState<GiphyResult[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchGifs = useCallback(async () => {
    setLoading(true);
    const endpoint = debouncedSearch
      ? `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(debouncedSearch)}&limit=24`
      : `https://api.giphy.com/v1/gifs/trending?api_key=${GIPHY_API_KEY}&limit=24`;

    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      setGifs(data.data || []);
    } catch (error) {
      console.error('Failed to fetch GIFs from Giphy:', error);
      setGifs([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchGifs();
  }, [fetchGifs]);

  return (
    <Modal opened={isOpen} onClose={onClose} title="Search for a GIF" size="lg">
      <TextInput
        placeholder="Search Giphy"
        value={search}
        onChange={(event) => setSearch(event.currentTarget.value)}
        disabled={loading}
      />
      <Box mt="md" style={{ minHeight: '300px', position: 'relative' }}>
        {loading ? (
          <Center style={{ height: '100%' }}>
            <Loader />
          </Center>
        ) : (
          <SimpleGrid cols={3}>
            {gifs.map((gif) => (
              <img
                key={gif.id}
                src={gif.images.fixed_width.url}
                alt="GIF"
                style={{ cursor: 'pointer', width: '100%', height: 'auto', objectFit: 'cover' }}
                onClick={() => {
                  onGifSelect(gif.url);
                  onClose();
                }}
              />
            ))}
          </SimpleGrid>
        )}
        {gifs.length === 0 && !loading && (
          <Text align="center" mt="xl">
            No GIFs found.
          </Text>
        )}
      </Box>
    </Modal>
  );
}

export default GifModal;
