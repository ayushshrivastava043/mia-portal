# 🤖 AI Bot Model Training - Complete Guide

## ✅ What's Been Added

### 1. Training Section on Website
- **Location**: `mia_portal/ai_bot_training_section.html`
- **Features**: 
  - Multi-step form (5 sections)
  - Progress bar
  - Validation
  - Success/Error messages
  - Professional UI with gradient styling

### 2. Training API Endpoint
- **Endpoint**: `POST http://localhost:7001/api/train`
- **Location**: `mia_portal/ai_assistant_api/ai_server.py`
- **Function**: Updates Mia's knowledge base in real-time

## 📋 Form Sections

### Step 1: Basic Information
- Full Name
- Profession/Title
- Location

### Step 2: Education & Background
- Education details
- Bio
- Interests

### Step 3: Skills & Expertise
- Technical Skills
- Areas of Expertise

### Step 4: Projects & Work
- Recent Projects
- Work Experience

### Step 5: Review & Submit
- Review all information
- Submit to train bot

## 🚀 How to Use

### For End Users (Training Mia's Bot)

1. **Access the Website**: Open `http://localhost:4001`
2. **Find the Training Section**: Scroll to the "AI Bot Model Training" section
3. **Fill Out the Form**: Complete all 5 steps
4. **Submit**: Click "Submit to Train Bot"
5. **Success!**: The bot is now trained with your information

### For Developers (Adding More Fields)

Edit `ai_bot_training_section.html` and add new fields:

```html
<div class="form-step" id="step6" style="display: none;">
    <h3>Your New Section</h3>
    <div>
        <label>New Field</label>
        <input type="text" name="newField" />
    </div>
</div>
```

Update the AI server (`ai_server.py`) to handle the new field:

```python
@app.route('/api/train', methods=['POST'])
def train_bot():
    data = request.json
    # Add your new field
    if 'newField' in data:
        MIA_KNOWLEDGE_BASE['newSection']['newField'] = data['newField']
```

## 🔧 Technical Details

### Form Processing
- Converts text fields to arrays where needed
- Parses projects and experience with specific formats
- Validates required fields
- Shows progress indicator

### Knowledge Base Updates
- Updates in real-time (no restart needed)
- Preserves existing data
- Handles arrays and objects
- Logs all training activity

## 📊 API Usage

### Test the Training Endpoint

```bash
curl -X POST http://localhost:7001/api/train \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mia",
    "profession": "AI/ML Developer",
    "bio": "Description here",
    "skills": ["Python", "ML"],
    "projects": ["Project 1 - Description"]
  }'
```

### Success Response

```json
{
  "status": "success",
  "message": "Mia's AI assistant has been trained successfully!",
  "updated_fields": ["name", "profession", "bio", "skills", "projects"],
  "timestamp": "2025-10-26T14:56:43.538369"
}
```

## 🎯 Next Steps

1. **Customize the Form**: Update placeholders with Mia's actual information examples
2. **Add More Fields**: Add sections for certifications, languages, achievements
3. **Add File Upload**: Allow uploading resume/CV for automatic parsing
4. **Add Review Page**: Show all entered data before submission
5. **Add Persistence**: Save training data to database/file for persistence across server restarts

## 🔍 Troubleshooting

### Form Not Showing
- Check browser console for JavaScript errors
- Ensure `ai_bot_training_section.html` exists in `mia_portal/` directory
- Verify server is running on port 4001

### Training Fails
- Check AI server is running on port 7001
- Verify API endpoint is accessible: `http://localhost:7001/api/health`
- Check server logs in `/tmp/mia-ai-server.log`

### Data Not Updating
- Restart AI server after making changes
- Check knowledge base in `ai_server.py`
- Verify data format matches expected structure

## 📝 Current Features

✅ Multi-step form with 5 sections  
✅ Progress indicator  
✅ Form validation  
✅ API endpoint for training  
✅ Real-time knowledge base updates  
✅ Success/Error messages  
✅ Professional UI with gradients  
✅ Responsive design  
✅ Logging and error handling  

## 🎓 Learn More

- Training Documentation: `mia_portal/ai_assistant_api/customize_mia.md`
- API Documentation: Check the Flask routes in `ai_server.py`
- Chatbot Configuration: `mia_portal/assets/js/enhanced-chatbot-widget-fixed.js`

