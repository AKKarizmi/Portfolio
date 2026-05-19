from contextvars import Token
from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth import authenticate, login
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from streamlit import status
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status, viewsets
from .models import *
from .serializer import (
    AboutFeatureSerializer,
    CertificationSerializer,
    ProjectSerializer,
    CategorySerializer,
    SkillSerializer,
    SiteContentSerializer
)

def home(request):
    return render(request, 'index.html')

@api_view(['GET'])
def about_features(request):
    features = AboutFeature.objects.all()
    serializer = AboutFeatureSerializer(features, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def user_auth(request):
    username = request.data.get('username')
    print(username)
    password = request.data.get('password')
    print(password)
    user = authenticate(username=username, password=password)

    if user and user.is_superuser:
        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            'token': token.key,
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
            }
        })

    return Response(
        {'error': 'Invalid credentials'},
        status=status.HTTP_401_UNAUTHORIZED
    )

@login_required
@api_view(['PUT'])
def change_password(request):
    username = request.data.get('username')
    old_password = request.data.get('old_password')
    new_password = request.data.get('new_password')

    user = authenticate(username=username, password=old_password)

    if user:
        user.set_password(new_password)
        user.save()
        return Response({'message': 'Password changed successfully'})

    return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

# @api_view(['GET', 'POST'])
# def project_list(request):
#     # GET all projects
#     if request.method == 'GET':
#         projects = Project.objects.all().order_by('-created_at')
#         serializer = ProjectSerializer(projects, many=True)
#         return Response(serializer.data)

#     # CREATE project
#     elif request.method == 'POST':
#         serializer = ProjectSerializer(data=request.data)

#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data, status=status.HTTP_201_CREATED)

#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# -----------------------------
# PROJECTS
# -----------------------------
@api_view(['GET', 'POST'])
def project_list(request):

    if request.method == 'GET':
        projects = Project.objects.all().order_by('-created_at')
        serializer = ProjectSerializer(projects, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = ProjectSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'DELETE'])
def project_detail(request, pk):

    try:
        project = Project.objects.get(pk=pk)
    except Project.DoesNotExist:
        return Response({"error": "Project not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = ProjectSerializer(project, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'DELETE':
        project.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# -----------------------------
# CATEGORIES
# -----------------------------
@api_view(['GET', 'POST'])
def category_list(request):

    if request.method == 'GET':
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = CategorySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'DELETE'])
def category_detail(request, pk):

    try:
        category = Category.objects.get(pk=pk)
    except Category.DoesNotExist:
        return Response({"error": "Category not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = CategorySerializer(category, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'DELETE':
        category.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# -----------------------------
# SKILLS
# -----------------------------
@api_view(['GET', 'POST'])
def skill_list(request):

    if request.method == 'GET':
        skills = Skill.objects.all()
        serializer = SkillSerializer(skills, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = SkillSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'DELETE'])
def skill_detail(request, pk):

    try:
        skill = Skill.objects.get(pk=pk)
    except Skill.DoesNotExist:
        return Response({"error": "Skill not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = SkillSerializer(skill, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'DELETE':
        skill.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# -----------------------------
# SITE CONTENT (SINGLE OBJECT)
# -----------------------------
@api_view(['GET', 'PUT'])
def site_content(request):

    content, created = SiteContent.objects.get_or_create(id=1)

    if request.method == 'GET':
        serializer = SiteContentSerializer(content)
        return Response(serializer.data)

    if request.method == 'PUT':
        serializer = SiteContentSerializer(content, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

# -----------------------------
# CERTIFICATIONS
# -----------------------------
@api_view(['GET', 'POST'])
def certification_list(request):
    if request.method == 'GET':
        certifications = Certification.objects.all()
        # ← Pass request context so image_url can build absolute URLs
        serializer = CertificationSerializer(certifications, many=True, context={'request': request})
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = CertificationSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def certification_detail(request, pk):
    try:
        certification = Certification.objects.get(pk=pk)
    except Certification.DoesNotExist:
        return Response({"error": "Certification not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = CertificationSerializer(certification, context={'request': request})
        return Response(serializer.data)

    if request.method == 'PUT':
        serializer = CertificationSerializer(certification, data=request.data, partial=True, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'DELETE':
        certification.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)