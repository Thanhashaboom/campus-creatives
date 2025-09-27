from django.urls import path
from . import views

urlpatterns = [
    # Authentication
    path('auth/register/', views.register, name='register'),
    path('auth/login/', views.login, name='login'),
    path('auth/me/', views.get_current_user, name='current_user'),
    
    # Posts
    path('posts/', views.PostListCreateView.as_view(), name='post-list'),
    path('posts/<int:pk>/', views.PostDetailView.as_view(), name='post-detail'),
    
    # Comments
    path('posts/<int:post_id>/comments/', views.CommentListCreateView.as_view(), name='comment-list'),
    path('comments/<int:pk>/', views.CommentDetailView.as_view(), name='comment-detail'),
    
    # Likes
    path('posts/<int:post_id>/like/', views.like_post, name='like-post'),
    
    # Profiles
    path('profiles/<int:pk>/', views.ProfileDetailView.as_view(), name='profile-detail'),
    
    # Homepage
    path('homepage-stats/', views.homepage_stats, name='homepage-stats'),
]
