# 🎯 How to Train Mia's Chatbot

## 📋 Quick Start

### Step 1: Edit `ai_server.py`

Open `/Users/ayush/AI_Projects/Website/mia_portal/ai_assistant_api/ai_server.py` and update the `MIA_KNOWLEDGE_BASE` section with Mia's actual information.

### Step 2: Customize the Knowledge Base

```python
MIA_KNOWLEDGE_BASE = {
    "about_mia": {
        "name": "Mia",  # ← Update this
        "profession": "Your Profession",  # ← Update this
        "location": "Your Location",  # ← Update this
        "bio": "Your actual bio here...",  # ← Update this
        "education": "Your education",  # ← Update this
        "interests": ["Interest 1", "Interest 2"]  # ← Update this
    },
    
    "skills": [
        "Your", "Actual", "Skills", "Here"  # ← Update this
    ],
    
    "projects": [
        {
            "name": "Your Project Name",  # ← Update this
            "description": "Actual description",  # ← Update this
            "tech": ["Tech", "Stack"]  # ← Update this
        }
    ],
    
    "experience": [
        {
            "role": "Your Role",  # ← Update this
            "company": "Company Name",  # ← Update this
            "description": "Your responsibilities"  # ← Update this
        }
    ]
}
```

### Step 3: Restart the AI Server

After making changes, restart the server:

```bash
cd /Users/ayush/AI_Projects/Website/mia_portal
# Kill old server
ps aux | grep "python.*ai_server" | grep -v grep | awk '{print $2}' | xargs kill

# Start new server
python3 ai_assistant_api/ai_server.py > /tmp/mia-ai-server.log 2>&1 &
```

## 🎓 Training Methods

### Method 1: Update Knowledge Base (Easiest)

Just edit the `MIA_KNOWLEDGE_BASE` dictionary in `ai_server.py` with Mia's information.

### Method 2: Add Custom Responses

Add new question patterns and responses:

```python
"my_custom_topic": {
    "patterns": ["keyword1", "keyword2"],
    "response": "Custom response here"
}
```

### Method 3: Add to `common_questions`

Extend the `common_questions` section:

```python
"your_topic": {
    "patterns": ["question words"],
    "response": "Your answer"
}
```

## 📝 Example Customization

Here's how to add a new topic about hobbies:

```python
"hobbies": {
    "patterns": ["hobby", "interests", "what do you do", "free time"],
    "response": "Mia enjoys [hobby 1], [hobby 2], and [hobby 3]. She believes in maintaining a good work-life balance! 🎨"
}
```

## 🔄 Current System Features

✅ Intelligent pattern matching  
✅ Contextual understanding  
✅ Multiple response variations  
✅ Knowledge base queries  
✅ Skill and project showcases  

## 🚀 Next Steps

1. **Update Mia's Info**: Replace placeholder data with real information
2. **Test Chatbot**: Try different questions on the website
3. **Iterate**: Add more questions/responses as needed
4. **Advanced**: Consider integrating with OpenAI/Claude for more intelligent responses

## 💡 Pro Tip

You can expand the `get_intelligent_response()` function to use external AI APIs for more advanced responses:

```python
# Example: Integrate with OpenAI
import openai

def get_intelligent_response(message):
    # First try knowledge base
    response = basic_intelligent_response(message)
    
    # If not found, use AI API
    if response == default_response:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": message}]
        )
    
    return response
```

