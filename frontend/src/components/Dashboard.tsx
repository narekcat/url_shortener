import React from 'react';
import { Container, Row, Col, Card, Alert, Spinner } from 'react-bootstrap';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { urlService, handleApiError } from '../services/api';
import UrlCard from './UrlCard';
import toast from 'react-hot-toast';
import type { UrlItem } from '../types';

const Dashboard: React.FC = () => {
  const queryClient = useQueryClient();

  // Fetch all URLs
  const { 
    data: urls, 
    isLoading, 
    error 
  } = useQuery({
    queryKey: ['urls'],
    queryFn: urlService.getAllUrls,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  // Delete URL mutation
  const deleteUrlMutation = useMutation({
    mutationFn: (id: string) => urlService.deleteUrl(id),
    onSuccess: () => {
      toast.success('URL deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['urls'] });
    },
    onError: (error) => {
      const errorMessage = handleApiError(error);
      toast.error(errorMessage);
    }
  });

  // Toggle URL status mutation
  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) => 
      urlService.toggleUrlStatus(id, isActive),
    onSuccess: (updatedUrl) => {
      toast.success(`URL ${updatedUrl.isActive ? 'activated' : 'deactivated'} successfully!`);
      queryClient.invalidateQueries({ queryKey: ['urls'] });
    },
    onError: (error) => {
      const errorMessage = handleApiError(error);
      toast.error(errorMessage);
    }
  });

  const handleDelete = (id: string) => {
    deleteUrlMutation.mutate(id);
  };

  const handleToggleActive = (id: string, isActive: boolean) => {
    toggleStatusMutation.mutate({ id, isActive });
  };

  const urlList = urls || [];
  const totalUrls = urlList.length;
  const activeUrls = urlList.filter(url => url.isActive).length;
  const totalClicks = urlList.reduce((sum, url) => sum + url.visits, 0);

  if (isLoading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading your URLs...</p>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error loading URLs</Alert.Heading>
          <p>{handleApiError(error)}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2 className="mb-4">Your URLs</h2>
          
          {/* Statistics Cards */}
          <Row className="mb-4">
            <Col md={4}>
              <Card className="stats-card text-white h-100">
                <Card.Body className="text-center">
                  <h3 className="display-6">{totalUrls}</h3>
                  <p className="mb-0">Total URLs</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="stats-card text-white h-100">
                <Card.Body className="text-center">
                  <h3 className="display-6">{activeUrls}</h3>
                  <p className="mb-0">Active URLs</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="stats-card text-white h-100">
                <Card.Body className="text-center">
                  <h3 className="display-6">{totalClicks}</h3>
                  <p className="mb-0">Total Clicks</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row>
        <Col>
          {urlList.length === 0 ? (
            <Card className="text-center py-5">
              <Card.Body>
                <h5 className="text-muted">No URLs created yet</h5>
                <p className="text-muted">
                  Start by shortening your first URL above!
                </p>
              </Card.Body>
            </Card>
          ) : (
            <div>
              {urlList.map((url: UrlItem) => (
                <UrlCard
                  key={url.id}
                  url={url}
                  onDelete={handleDelete}
                  onToggleActive={handleToggleActive}
                />
              ))}
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
