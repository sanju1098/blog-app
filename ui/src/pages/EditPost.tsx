import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePost, useUpdatePost } from '@/hooks/usePosts';
import { PostForm } from '@/components/PostForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { useEffect } from 'react';

export const EditPost = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { data: post, isLoading, error } = usePost(id!);
  const updatePost = useUpdatePost();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (post && user?.id !== post.author._id) {
      navigate('/');
    }
  }, [post, user, navigate]);

  const handleSubmit = (data: { title: string; body: string }) => {
    if (!id) return;
    updatePost.mutate(
      { id, data },
      {
        onSuccess: () => {
          navigate(`/posts/${id}`);
        },
      }
    );
  };

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-10 w-1/4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          {error instanceof Error ? error.message : 'Post not found'}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Edit Post</CardTitle>
        </CardHeader>
        <CardContent>
          <PostForm
            post={post}
            onSubmit={handleSubmit}
            isLoading={updatePost.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
};

