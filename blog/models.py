from django.db import models

# -----------------------------
# CATEGORY MODEL
# -----------------------------
class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name


# -----------------------------
# SKILL MODEL
# -----------------------------
class Skill(models.Model):
    name = models.CharField(max_length=100)
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name="skills"
    )
    proficiency = models.IntegerField(help_text="Proficiency level (1-10)")
    def __str__(self):
        return f"{self.name} ({self.category.name})"


# -----------------------------
# PROJECT MODEL
# -----------------------------
class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()

    # Store tech stack as simple text (React can handle tags)
    tech_stack = models.TextField(help_text="Comma-separated values")

    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        related_name="projects"
    )

    github_link = models.URLField(blank=True, null=True)
    demo_link = models.URLField(blank=True, null=True)
    youtube_link = models.URLField(blank=True, null=True)

    image = models.ImageField(upload_to="projects/", blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


# -----------------------------
# SITE CONTENT MODEL
# -----------------------------
class SiteContent(models.Model):
    # Hero Section
    hero_name = models.CharField(max_length=200, blank=True)
    hero_title = models.CharField(max_length=200, blank=True)
    hero_tagline = models.TextField(blank=True)

    # About Section
    about_text = models.TextField(blank=True)

    # Contact
    contact_email = models.EmailField(blank=True)

    # Location
    location = models.CharField(max_length=255, blank=True)

    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    twitter_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    telegram_url = models.URLField(blank=True)
    discord_url = models.URLField(blank=True)
    website_url = models.URLField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Site Content"
    
class AboutFeature(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=50)

    def __str__(self):
        return self.title
    
class Certification(models.Model):
    title = models.CharField(max_length=255)
    issuer = models.CharField(max_length=255)
    issue_date = models.DateField()
    description = models.TextField(blank=True)
    credential_id = models.CharField(max_length=255, blank=True, null=True)
    credential_url = models.URLField(blank=True, null=True)
    image = models.ImageField(upload_to='certifications/', blank=True, null=True)
    skills = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.title