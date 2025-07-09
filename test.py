from google.cloud import translate_v2 as translate
import os

def translate_hindi_to_english_with_key_file(text_to_translate, path_to_key_file):
    """
    Translates a given Hindi string to English using a service account key file.

    Args:
        text_to_translate (str): The Hindi text string to be translated.
        path_to_key_file (str): The absolute or relative path to your service account JSON key file.
    """

    # Set the GOOGLE_APPLICATION_CREDENTIALS environment variable
    # This tells the google-cloud-python client libraries where to find the credentials.
    os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = path_to_key_file

    client = translate.Client()

    # The target language for translation
    target_language = 'en'

    # Perform the translation
    result = client.translate(text_to_translate, target_language=target_language)

    print(f"Original Hindi text: {text_to_translate}")
    print(f"Translated English text: {result['translatedText']}")

# --- Example Usage ---
# IMPORTANT: Replace 'path/to/your/keyfile.json' with the actual path to your JSON key file.
# Make sure this path is correct relative to where you run the script, or use an absolute path.
service_account_key_path = 'compelling-muse-461008-g5-259cfe2e0dba.json' # e.g., './my-project-12345-abcdef.json'

# Verify the file exists (optional, but good practice for debugging)
if not os.path.exists(service_account_key_path):
    print(f"Error: Key file not found at '{service_account_key_path}'. Please check the path.")
else:
    hindi_string = "नमस्ते दुनिया"  # This means "Hello world" in Hindi
    translate_hindi_to_english_with_key_file(hindi_string, service_account_key_path)

    another_hindi_string = "आप कैसे हैं?" # This means "How are you?" in Hindi
    translate_hindi_to_english_with_key_file(another_hindi_string, service_account_key_path)