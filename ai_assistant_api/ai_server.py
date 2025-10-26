#!/usr/bin/env python3
"""
Mia's AI Assistant API Server
Enhanced with knowledge base and intelligent responses
Runs on port 7001
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
import json
import os
from datetime import datetime
import re

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*", "methods": ["GET", "POST", "OPTIONS"]}})

# ============================================
# KNOWLEDGE BASE FOR MIA
# ============================================

MIA_KNOWLEDGE_BASE = {
    "about_mia": {
        "name": "Mia",
        "profession": "AI/ML Developer & Data Scientist",
        "location": "Your Location",
        "bio": "I'm a passionate AI/ML developer with expertise in machine learning, data science, and building intelligent systems.",
        "education": "Relevant educational background here",
        "interests": ["AI/ML", "Data Science", "Technology", "Innovation"]
    },
    
    "skills": [
        "Python", "Machine Learning", "Deep Learning", 
        "Data Science", "Neural Networks", "Natural Language Processing"
    ],
    
    "projects": [
        {
            "name": "AI-Powered Application",
            "description": "Description of your AI project",
            "tech": ["Python", "TensorFlow", "Flask"]
        },
        {
            "name": "Data Analysis Dashboard",
            "description": "Description of your data project",
            "tech": ["Python", "Pandas", "Matplotlib"]
        }
    ],
    
    "experience": [
        {
            "role": "AI/ML Developer",
            "company": "Your Company",
            "description": "Key responsibilities and achievements"
        }
    ],
    
    "greetings": {
        "patterns": ["hello", "hi", "hey", "greetings", "good morning", "good afternoon", "good evening"],
        "responses": [
            "Hello! I'm Mia's AI assistant. How can I help you learn about her work?",
            "Hi there! Welcome to Mia's portal. What would you like to know about her?",
            "Hey! I'm here to help you explore Mia's projects and expertise. What interests you?"
        ]
    },
    
    "common_questions": {
        "name": {
            "patterns": ["name", "who are you", "introduce yourself"],
            "response": "I'm Mia's AI assistant! I can tell you about her work, projects, skills, and help you navigate her portfolio. What would you like to know?"
        },
        "skills": {
            "patterns": ["skills", "what can", "expertise", "technologies", "abilities"],
            "response": "Mia has expertise in {skills}. She's proficient in machine learning, data science, and building AI-powered applications. Would you like to learn more about her projects?"
        },
        "projects": {
            "patterns": ["projects", "work", "portfolio", "what has she done", "examples"],
            "response": "Mia has worked on several projects including AI-powered applications and data analysis dashboards. Each project demonstrates her skills in Python, machine learning, and data science. Which area interests you?"
        },
        "contact": {
            "patterns": ["contact", "reach out", "email", "linkedin", "how to connect"],
            "response": "You can reach out to Mia through her contact information on the portal. She's always open to connecting with fellow developers and collaborators!"
        },
        "bio": {
            "patterns": ["about", "who is mia", "tell me about mia", "background"],
            "response": "{bio} She's passionate about AI/ML and data science. Would you like to know more about her projects or skills?"
        }
    }
}

# ============================================
# INTELLIGENT RESPONSE SYSTEM
# ============================================

def get_intelligent_response(message):
    """
    Process message and generate intelligent response based on knowledge base
    """
    message_lower = message.lower()
    
    # Check for greetings
    if any(greeting in message_lower for greeting in MIA_KNOWLEDGE_BASE["greetings"]["patterns"]):
        import random
        return random.choice(MIA_KNOWLEDGE_BASE["greetings"]["responses"])
    
    # Check for name/introduction
    if any(pattern in message_lower for pattern in MIA_KNOWLEDGE_BASE["common_questions"]["name"]["patterns"]):
        return MIA_KNOWLEDGE_BASE["common_questions"]["name"]["response"]
    
    # Check for skills
    if any(pattern in message_lower for pattern in MIA_KNOWLEDGE_BASE["common_questions"]["skills"]["patterns"]):
        skills = ", ".join(MIA_KNOWLEDGE_BASE["skills"][:5])
        response = MIA_KNOWLEDGE_BASE["common_questions"]["skills"]["response"].format(skills=skills)
        return response
    
    # Check for projects
    if any(pattern in message_lower for pattern in MIA_KNOWLEDGE_BASE["common_questions"]["projects"]["patterns"]):
        return MIA_KNOWLEDGE_BASE["common_questions"]["projects"]["response"]
    
    # Check for contact
    if any(pattern in message_lower for pattern in MIA_KNOWLEDGE_BASE["common_questions"]["contact"]["patterns"]):
        return MIA_KNOWLEDGE_BASE["common_questions"]["contact"]["response"]
    
    # Check for about/bio
    if any(pattern in message_lower for pattern in MIA_KNOWLEDGE_BASE["common_questions"]["bio"]["patterns"]):
        bio = MIA_KNOWLEDGE_BASE["about_mia"]["bio"]
        return MIA_KNOWLEDGE_BASE["common_questions"]["bio"]["response"].format(bio=bio)
    
    # Check for specific technologies
    if "python" in message_lower:
        return "Yes! Mia uses Python extensively for machine learning, data science, and building AI applications. She's proficient with libraries like NumPy, Pandas, Scikit-learn, and TensorFlow."
    
    if any(term in message_lower for term in ["machine learning", "ml", "deep learning", "neural network"]):
        return "Absolutely! Machine learning is one of Mia's core expertise areas. She works with various ML algorithms, deep learning frameworks, and has experience building end-to-end ML solutions."
    
    if any(term in message_lower for term in ["data", "dataset", "analysis", "visualization"]):
        return "Mia has strong data science skills including data analysis, preprocessing, visualization, and statistical modeling. She's experienced in working with various types of data and extracting meaningful insights."
    
    # Default contextual response
    return f"Thanks for asking! While I can help you learn about Mia's work, projects, and expertise, this specific question ({message}) might be better answered by reviewing her portfolio or contacting her directly. What would you like to know about her background, skills, or projects? 🚀"

# ============================================
# FLASK ROUTES
# ============================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': "Mia's AI Assistant",
        'port': 7001,
        'version': '2.0.0',
        'features': ['knowledge_base', 'intelligent_responses', 'contextual_understanding']
    })

@app.route('/api/init', methods=['POST'])
def init():
    """Initialize RAG system"""
    return jsonify({
        'status': 'ready',
        'message': 'Mia\'s knowledge base initialized successfully',
        'knowledge_base': {
            'about_mia': MIA_KNOWLEDGE_BASE['about_mia']['name'],
            'skills_count': len(MIA_KNOWLEDGE_BASE['skills']),
            'projects_count': len(MIA_KNOWLEDGE_BASE['projects'])
        }
    })

@app.route('/api/status', methods=['GET'])
def status():
    """Get RAG status"""
    return jsonify({
        'status': 'ready',
        'message': 'Mia\'s AI system is operational',
        'knowledge_base_loaded': True
    })

@app.route('/api/chat', methods=['POST'])
def chat():
    """AI chat endpoint with intelligent responses"""
    try:
        data = request.json
        message = data.get('message', '')
        conversation_history = data.get('history', [])
        
        logger.info(f"📩 Received message: {message}")
        
        # Generate intelligent response
        response = get_intelligent_response(message)
        
        logger.info(f"🤖 Generated response: {response[:100]}...")
        
        return jsonify({
            'status': 'success',
            'response': response,
            'timestamp': datetime.now().isoformat(),
            'confidence': 'high',
            'source': 'knowledge_base'
        })
        
    except Exception as e:
        logger.error(f"❌ Error processing chat: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': f'Sorry, I encountered an issue: {str(e)}',
            'error': str(e)
        }), 500

@app.route('/api/knowledge/<category>', methods=['GET'])
def get_knowledge(category):
    """Get knowledge base information"""
    if category == 'about':
        return jsonify(MIA_KNOWLEDGE_BASE['about_mia'])
    elif category == 'skills':
        return jsonify(MIA_KNOWLEDGE_BASE['skills'])
    elif category == 'projects':
        return jsonify(MIA_KNOWLEDGE_BASE['projects'])
    elif category == 'experience':
        return jsonify(MIA_KNOWLEDGE_BASE['experience'])
    else:
        return jsonify({'error': 'Invalid category'}), 400

@app.route('/api/train', methods=['POST'])
def train_bot():
    """Train the bot with new data from form"""
    try:
        data = request.json
        logger.info(f"🎓 Training data received: {data}")
        
        # Update knowledge base with new data
        if 'name' in data:
            MIA_KNOWLEDGE_BASE['about_mia']['name'] = data['name']
        if 'profession' in data:
            MIA_KNOWLEDGE_BASE['about_mia']['profession'] = data['profession']
        if 'location' in data:
            MIA_KNOWLEDGE_BASE['about_mia']['location'] = data['location']
        if 'bio' in data:
            MIA_KNOWLEDGE_BASE['about_mia']['bio'] = data['bio']
        if 'education' in data:
            MIA_KNOWLEDGE_BASE['about_mia']['education'] = data['education']
        if 'interests' in data:
            MIA_KNOWLEDGE_BASE['about_mia']['interests'] = data['interests'] if isinstance(data['interests'], list) else [data['interests']]
        
        if 'skills' in data:
            MIA_KNOWLEDGE_BASE['skills'] = data['skills'] if isinstance(data['skills'], list) else [data['skills']]
        
        if 'projects' in data:
            projects = data['projects'] if isinstance(data['projects'], list) else []
            MIA_KNOWLEDGE_BASE['projects'] = [
                {
                    'name': proj.split(' - ')[0].strip(),
                    'description': proj.split(' - ')[1].strip() if ' - ' in proj else '',
                    'tech': []
                } for proj in projects if proj.strip()
            ]
        
        if 'experience' in data:
            experience = data['experience'] if isinstance(data['experience'], list) else []
            MIA_KNOWLEDGE_BASE['experience'] = [
                {
                    'role': exp.split(' at ')[0].strip() if ' at ' in exp else exp.strip(),
                    'company': exp.split(' at ')[1].strip() if ' at ' in exp else '',
                    'description': ''
                } for exp in experience if exp.strip()
            ]
        
        logger.info("✅ Knowledge base updated successfully")
        
        return jsonify({
            'status': 'success',
            'message': 'Mia\'s AI assistant has been trained successfully!',
            'updated_fields': list(data.keys()),
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"❌ Error training bot: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': f'Failed to train bot: {str(e)}'
        }), 500

# ============================================
# MAIN
# ============================================

if __name__ == '__main__':
    print("=" * 60)
    print("🤖 Starting Mia's AI Assistant API Server...")
    print("=" * 60)
    print("🌐 AI Server: http://localhost:7001")
    print("📊 Health Check: http://localhost:7001/api/health")
    print("💬 Chat Endpoint: http://localhost:7001/api/chat")
    print("📚 Knowledge Base: http://localhost:7001/api/knowledge/<category>")
    print("=" * 60)
    print(f"✅ Knowledge Base Loaded: {len(MIA_KNOWLEDGE_BASE['skills'])} skills, {len(MIA_KNOWLEDGE_BASE['projects'])} projects")
    print("🚀 Server ready!")
    print("=" * 60)
    
    app.run(host='0.0.0.0', port=7001, debug=True, use_reloader=False)
