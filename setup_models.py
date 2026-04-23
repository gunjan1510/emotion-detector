import urllib.request
import os

def download_file(url, destination):
    if not os.path.exists(destination):
        print(f"Downloading {os.path.basename(destination)}...")
        urllib.request.urlretrieve(url, destination)
        print(f"Downloaded {os.path.basename(destination)}.")
    else:
        print(f"{os.path.basename(destination)} already exists.")

# Model and Cascade URLs
MODEL_URL = "https://github.com/oarriaga/face_classification/raw/master/trained_models/emotion_models/fer2013_mini_XCEPTION.102-0.66.hdf5"
CASCADE_URL = "https://raw.githubusercontent.com/opencv/opencv/master/data/haarcascades/haarcascade_frontalface_default.xml"

# Paths
MODELS_DIR = "models"
MODEL_PATH = os.path.join(MODELS_DIR, "emotion_model.hdf5")
CASCADE_PATH = os.path.join(MODELS_DIR, "haarcascade_frontalface_default.xml")

if __name__ == "__main__":
    if not os.path.exists(MODELS_DIR):
        os.makedirs(MODELS_DIR)
    
    download_file(MODEL_URL, MODEL_PATH)
    download_file(CASCADE_URL, CASCADE_PATH)
    print("Model setup complete.")
