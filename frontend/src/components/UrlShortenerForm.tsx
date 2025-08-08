import React, { useState } from 'react';
import { Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { urlService, getShortUrl, handleApiError } from '../services/api';
import toast from 'react-hot-toast';
import type { CreateUrlRequest } from '../types';

const UrlShortenerForm: React.FC = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [showCustomSlug, setShowCustomSlug] = useState(false);
  const [shortUrl, setShortUrl] = useState('');

  const queryClient = useQueryClient();

  const createUrlMutation = useMutation({
    mutationFn: (data: CreateUrlRequest) => urlService.createUrl(data),
    onSuccess: (response) => {
      const fullShortUrl = getShortUrl(response.shortCode);
      setShortUrl(fullShortUrl);
      toast.success('URL shortened successfully!');
      
      // Reset form
      setOriginalUrl('');
      setCustomSlug('');
      setShowCustomSlug(false);
      
      // Invalidate queries to refresh URL list
      queryClient.invalidateQueries({ queryKey: ['urls'] });
    },
    onError: (error) => {
      const errorMessage = handleApiError(error);
      toast.error(errorMessage);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!originalUrl.trim()) {
      toast.error('Please enter a URL to shorten');
      return;
    }

    const data: CreateUrlRequest = {
      url: originalUrl.trim(),
    };

    if (customSlug.trim()) {
      data.customSlug = customSlug.trim();
    }

    createUrlMutation.mutate(data);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      toast.success('URL copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy URL');
    }
  };

  return (
    <div className="hero-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="text-center mb-5">
              <h1 className="display-4 fw-bold mb-3">URL Shortener</h1>
              <p className="lead">
                Transform your long URLs into short, manageable links with detailed analytics
              </p>
            </div>

            <Card className="card-custom">
              <Card.Body className="p-4">
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Enter your long URL</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type="url"
                        placeholder="https://example.com/very/long/url"
                        value={originalUrl}
                        onChange={(e) => setOriginalUrl(e.target.value)}
                        required
                        size="lg"
                      />
                    </InputGroup>
                  </Form.Group>

                  <div className="mb-3">
                    <Form.Check
                      type="switch"
                      id="custom-slug-switch"
                      label="Use custom short code (optional)"
                      checked={showCustomSlug}
                      onChange={(e) => setShowCustomSlug(e.target.checked)}
                    />
                  </div>

                  {showCustomSlug && (
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">Custom short code</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>{import.meta.env.VITE_BACKEND_URL || 'http://localhost:3002'}/</InputGroup.Text>
                        <Form.Control
                          type="text"
                          placeholder="my-custom-link"
                          value={customSlug}
                          onChange={(e) => setCustomSlug(e.target.value)}
                          pattern="[a-zA-Z0-9-_]+"
                          title="Only letters, numbers, hyphens and underscores are allowed"
                        />
                      </InputGroup>
                      <Form.Text className="text-muted">
                        Only letters, numbers, hyphens and underscores are allowed
                      </Form.Text>
                    </Form.Group>
                  )}

                  <div className="d-grid">
                    <Button
                      type="submit"
                      size="lg"
                      className="btn-custom"
                      disabled={createUrlMutation.isPending}
                    >
                      {createUrlMutation.isPending ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Shortening...
                        </>
                      ) : (
                        'Shorten URL'
                      )}
                    </Button>
                  </div>
                </Form>

                {shortUrl && (
                  <Alert variant="success" className="mt-4">
                    <h6 className="alert-heading mb-2">URL shortened successfully!</h6>
                    <InputGroup>
                      <Form.Control
                        type="text"
                        value={shortUrl}
                        readOnly
                        className="bg-light"
                      />
                      <Button
                        variant="outline-secondary"
                        onClick={copyToClipboard}
                        className="copy-button"
                      >
                        Copy
                      </Button>
                    </InputGroup>
                  </Alert>
                )}
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrlShortenerForm;
