import React from 'react';
import { Card, Button, Badge, Row, Col } from 'react-bootstrap';
import { getShortUrl } from '../services/api';
import toast from 'react-hot-toast';
import type { UrlCardProps } from '../types';

const UrlCard: React.FC<UrlCardProps> = ({ url, onDelete, onToggleActive }) => {
  const shortUrl = getShortUrl(url.shortCode);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      toast.success('URL copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy URL');
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this URL?')) {
      onDelete(url.id);
    }
  };

  const handleToggleActive = () => {
    onToggleActive(url.id, !url.isActive);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="url-card mb-3">
      <Card.Body>
        <Row className="align-items-center">
          <Col lg={6}>
            <div className="mb-2">
              <div className="d-flex align-items-center mb-2">
                <h6 className="mb-0 me-2">Short URL:</h6>
                <Badge bg={url.isActive ? 'success' : 'secondary'}>
                  {url.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              <div className="d-flex align-items-center">
                <code className="bg-light p-2 rounded me-2 flex-grow-1">
                  {shortUrl}
                </code>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={copyToClipboard}
                  className="copy-button"
                >
                  Copy
                </Button>
              </div>
            </div>
            <div>
              <small className="text-muted">Original URL:</small>
              <div className="text-truncate" style={{ maxWidth: '400px' }}>
                <a 
                  href={url.originalUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-decoration-none"
                >
                  {url.originalUrl}
                </a>
              </div>
            </div>
          </Col>
          
          <Col lg={3} className="text-center">
            <div className="mb-2">
              <h5 className="mb-0">{url.visits}</h5>
              <small className="text-muted">Clicks</small>
            </div>
            <small className="text-muted">
              Created: {formatDate(url.createdAt)}
            </small>
          </Col>
          
          <Col lg={3} className="text-end">
            <div className="btn-group" role="group">
              <Button
                variant={url.isActive ? "warning" : "success"}
                size="sm"
                onClick={handleToggleActive}
                className="me-1"
              >
                {url.isActive ? 'Deactivate' : 'Activate'}
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleDelete}
              >
                Delete
              </Button>
            </div>
          </Col>
        </Row>

        {url.title && (
          <Row className="mt-2">
            <Col>
              <strong>Title:</strong> {url.title}
            </Col>
          </Row>
        )}

        {url.description && (
          <Row className="mt-1">
            <Col>
              <strong>Description:</strong> {url.description}
            </Col>
          </Row>
        )}
      </Card.Body>
    </Card>
  );
};

export default UrlCard;
