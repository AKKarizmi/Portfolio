from rest_framework import serializers
from .models import *


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = "__all__"

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = "__all__"

class SiteContentSerializer(serializers.ModelSerializer):
    heroName = serializers.CharField(source='hero_name')
    heroTitle = serializers.CharField(source='hero_title')
    heroTagline = serializers.CharField(source='hero_tagline')
    aboutText = serializers.CharField(source='about_text')
    contactEmail = serializers.EmailField(source='contact_email')
    location = serializers.CharField()

    # socialLinks = serializers.SerializerMethodField()
    socialLinks = serializers.DictField(write_only=True, required=False)

    class Meta:
        model = SiteContent
        fields = [
            'heroName',
            'heroTitle',
            'heroTagline',
            'aboutText',
            'contactEmail',
            'location',
            'socialLinks',
        ]

    def to_representation(self, instance):
        data = super().to_representation(instance)

        data['socialLinks'] = {
            'github': instance.github_url,
            'linkedin': instance.linkedin_url,
            'twitter': instance.twitter_url,
            'youtube': instance.youtube_url,
            'instagram': instance.instagram_url,
            'facebook': instance.facebook_url,
            'telegram': instance.telegram_url,
            'discord': instance.discord_url,
            'website': instance.website_url,
        }

        return data
    def update(self, instance, validated_data):
        social_links = validated_data.pop('socialLinks', {})

        instance.hero_name = validated_data.get('hero_name', instance.hero_name)
        instance.hero_title = validated_data.get('hero_title', instance.hero_title)
        instance.hero_tagline = validated_data.get('hero_tagline', instance.hero_tagline)
        instance.about_text = validated_data.get('about_text', instance.about_text)
        instance.contact_email = validated_data.get('contact_email', instance.contact_email)
        instance.location = validated_data.get('location', instance.location)

        instance.github_url = social_links.get('github', instance.github_url)
        instance.linkedin_url = social_links.get('linkedin', instance.linkedin_url)
        instance.twitter_url = social_links.get('twitter', instance.twitter_url)
        instance.youtube_url = social_links.get('youtube', instance.youtube_url)

        instance.instagram_url = social_links.get('instagram', instance.instagram_url)
        instance.facebook_url = social_links.get('facebook', instance.facebook_url)
        instance.telegram_url = social_links.get('telegram', instance.telegram_url)
        instance.discord_url = social_links.get('discord', instance.discord_url)
        instance.website_url = social_links.get('website', instance.website_url)

        instance.save()
        return instance
    
class AboutFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutFeature
        fields = '__all__'

class CertificationSerializer(serializers.ModelSerializer):
    date = serializers.DateField(source='issue_date')
    certificate_url = serializers.URLField(source='credential_url', required=False, allow_blank=True)
    # Removed website_url (see task #4)
    
    # Add full image URL (see task #3)
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Certification
        fields = [
            'id', 'title', 'issuer', 'date', 'description',  # ← Added description
            'credential_id', 'certificate_url',
            'image', 'image_url',  # ← Added image_url
            'skills',
        ]
        extra_kwargs = {
            'credential_id': {'required': False, 'allow_blank': True},
            'image': {'required': False},
            'description': {'required': False, 'allow_blank': True},  # ← Added
        }
    
    def get_image_url(self, obj):
        """Return full absolute URL for image"""
        if obj.image and hasattr(obj.image, 'url'):
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            # Fallback: construct manually if request not available
            from django.conf import settings
            return f"{settings.MEDIA_URL.rstrip('/')}/{obj.image.url.lstrip('/')}"
        return None