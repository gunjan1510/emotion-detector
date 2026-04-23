# Sentient AI | Emotion Detection System

A high-performance web application that uses a Deep Learning (CNN) model to detect human emotions from facial expressions in real-time or from uploaded images.

## Features
- **Real-time Detection**: Live webcam stream with bounding boxes and emotion labels.
- **Image Upload**: Upload any photo to detect emotions of all faces present.
- **Modern UI**: Premium dark-mode interface with glassmorphism effects.
- **Pre-trained CNN**: Uses the `fer2013_mini_XCEPTION` model for high accuracy.

## Folder Structure
```
/project
  /models              # Model weights and Haar cascades
  /static
    /css               # Stylesheets
    /js                # Frontend logic
    /uploads           # Temp storage for uploaded images
  /templates           # HTML templates
  app.py               # Flask backend
  requirements.txt     # Python dependencies
  setup_models.py      # Script to download model files
```

## Setup Instructions

### 1. Install Dependencies
Ensure you have Python 3.8+ installed. Run:
```bash
pip install -r requirements.txt
```

### 2. Download Model Files
Run the setup script to download the pre-trained CNN model and Haar cascade:
```bash
python setup_models.py
```

### 3. Run the Application
Start the Flask server:
```bash
python app.py
```

### 4. Access the Web Interface
Open your browser and navigate to:
`http://127.0.0.1:5000`

## Emotion Categories
The model detects the following emotions:
- Happy
- Sad
- Angry
- Neutral
- Surprise
- Fear
- Disgust
