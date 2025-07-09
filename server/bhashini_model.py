import sys
import json
import os
import subprocess
import torch
import soundfile as sf
import tempfile
import logging
import time
from google.cloud import translate_v2 as translate

# --- START: Google Cloud Authentication Setup ---
current_script_dir = os.path.dirname(__file__)
json_key_path = os.path.abspath(
    os.path.join(current_script_dir, '..', 'compelling-muse-461008-g5-259cfe2e0dba.json')
)
os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = json_key_path

# --- Configure logging to stderr ---
for handler in logging.root.handlers[:]:
    if isinstance(handler, logging.StreamHandler) and handler.stream == sys.stdout:
        logging.root.removeHandler(handler)
logging.getLogger().setLevel(logging.WARNING)
stderr_handler = logging.StreamHandler(sys.stderr)
formatter = logging.Formatter(
    '[Bhashini ASR/Translate %(levelname)s %(asctime)s]: %(message)s'
)
stderr_handler.setFormatter(formatter)
logging.getLogger().addHandler(stderr_handler)

# Initialize Google Translate client
translate_client = None
try:
    translate_client = translate.Client()
    logging.info("Google Translate client initialized successfully.")
except Exception as e:
    logging.error(
        f"Failed to initialize Google Translate client: {e}. "
        "Please ensure GOOGLE_APPLICATION_CREDENTIALS is set correctly and points to a valid key."
    )

# Ensure NeMo is available
try:
    import nemo.collections.asr as nemo_asr
except ImportError:
    print(json.dumps({
        "success": False,
        "error": "NeMo library not installed. Please install it first.",
        "transcript": ""
    }, ensure_ascii=False))
    sys.exit(1)


def convert_audio_to_16khz(input_path):
    try:
        temp_file = tempfile.NamedTemporaryFile(suffix='.wav', delete=False)
        temp_path = temp_file.name
        temp_file.close()
        cmd = [
            'ffmpeg', '-y', '-i', input_path,
            '-ac', '1', '-ar', '16000', temp_path
        ]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        logging.info(f"FFmpeg stderr: {result.stderr.strip()}")
        return temp_path
    except subprocess.CalledProcessError as e:
        raise Exception(f"FFmpeg conversion failed: {e.stderr.strip()}")
    except Exception as e:
        raise Exception(f"Audio conversion failed: {str(e)}")


def load_bhashini_model():
    try:
        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        model_path = os.path.join(os.path.dirname(__file__), 'indicconformer_stt_hi_hybrid_rnnt_large.nemo')
        if not os.path.exists(model_path):
            raise Exception(f"Model file not found at {model_path}.")
        model = nemo_asr.models.EncDecCTCModel.restore_from(restore_path=model_path)
        model.eval()
        model = model.to(device)
        logging.info("Bhashini model loaded successfully.")
        return model
    except Exception as e:
        raise Exception(f"Failed to load Bhashini model: {e}")


def translate_text_google(text, target_language='en', source_language='hi'):
    global translate_client
    if not translate_client:
        logging.error("Google Translate client not initialized. Cannot perform translation.")
        return text

    start_time = time.time()
    try:
        result = translate_client.translate(
            text,
            target_language=target_language,
            source_language=source_language
        )
        duration = time.time() - start_time
        logging.warning(f"Translation time: {duration:.3f} seconds.")
        logging.info(f"Original Text ({source_language}): {text}")
        logging.info(f"Translated Text ({target_language}): {result['translatedText']}")
        return result['translatedText']
    except Exception as e:
        logging.error(f"Google Translate API error: {e}. Returning original text.")
        return text


def transcribe_audio(model, audio_path):
    try:
        results = {}
        model.cur_decoder = "rnnt"

        start_time = time.time()
        transcription_list = model.transcribe(
            [audio_path], batch_size=1, logprobs=False, language_id='hi'
        )
        transcribe_duration = time.time() - start_time
        logging.warning(f"Transcription time: {transcribe_duration:.3f} seconds.")
        logging.info(f"Raw transcription list: {transcription_list}")

        hindi_ctc_text = ""
        if isinstance(transcription_list, (list, tuple)) and transcription_list:
            if isinstance(transcription_list[0], (list, tuple)) and transcription_list[0]:
                hindi_ctc_text = str(transcription_list[0][0])
            elif isinstance(transcription_list[0], str):
                hindi_ctc_text = transcription_list[0]

        logging.info(f"Extracted Hindi CTC text: {hindi_ctc_text}")
        english_transcript = translate_text_google(hindi_ctc_text)

        results['ctc_transcript_hindi'] = hindi_ctc_text
        results['transcript'] = english_transcript
        return results
    except Exception as e:
        raise Exception(f"Transcription/Translation failed: {e}")


def main():
    try:
        if len(sys.argv) != 2:
            logging.error("Usage: python bhashini_model.py <audio_file_path>")
            print(json.dumps({
                "success": False,
                "error": "Audio file path not provided.",
                "transcript": ""
            }, ensure_ascii=False))
            sys.exit(1)

        audio_file_path = sys.argv[1]
        if not os.path.exists(audio_file_path):
            raise Exception(f"Audio file not found: {audio_file_path}")

        converted_audio_path = convert_audio_to_16khz(audio_file_path)
        try:
            model = load_bhashini_model()
            transcription_results = transcribe_audio(model, converted_audio_path)
            response = {
                "success": True,
                "transcript": transcription_results['transcript'],
                "ctc_transcript_hindi": transcription_results.get('ctc_transcript_hindi', ''),
                "error": None
            }
        finally:
            if os.path.exists(converted_audio_path):
                os.unlink(converted_audio_path)

        print(json.dumps(response, ensure_ascii=False))
    except Exception as e:
        error_response = {
            "success": False,
            "transcript": "",
            "ctc_transcript_hindi": "",
            "error": str(e)
        }
        print(json.dumps(error_response, ensure_ascii=False))
        logging.error(f"Main script error: {e}", exc_info=True)
        sys.exit(1)


if __name__ == "__main__":
    main()
