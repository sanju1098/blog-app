import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useCreatePost } from '@/hooks/usePosts';
import { PostForm } from '@/components/PostForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect } from 'react';

export const CreatePost = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const createPost = useCreatePost();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (data: { title: string; body: string }) => {
    createPost.mutate(data, {
      onSuccess: () => {
        navigate('/');
      },
    });
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create New Post</CardTitle>
        </CardHeader>
        <CardContent>
          <PostForm onSubmit={handleSubmit} isLoading={createPost.isPending} />
        </CardContent>
      </Card>
    </div>
  );
};

