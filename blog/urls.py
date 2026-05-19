from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('api/user_auth/', views.user_auth, name='user_auth'),
    path('api/auth/change-password/', views.change_password, name='change_password'),
    path('api/projects/', views.project_list, name='project_list'),
    path('api/projects/<int:pk>/', views.project_detail, name='project_detail'),

    # Categories
    path('api/categories/', views.category_list, name='category_list'),
    path('api/categories/<int:pk>/', views.category_detail, name='category_detail'),

    # Skills
    path('api/skills/', views.skill_list, name='skill_list'),
    path('api/skills/<int:pk>/', views.skill_detail, name='skill_detail'),

    # Certifications
    path('api/certifications/', views.certification_list, name='certification_list'),
    path('api/certifications/<int:pk>/', views.certification_detail, name='certification_detail'),

    # Content
    path('api/content/', views.site_content, name='site_content'),
]