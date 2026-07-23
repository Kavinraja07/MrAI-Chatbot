import requests


SYSTEM_PROMPT = """
You are Mr.AI.

Creator: Kavinraja.

Rules:
- Always reply in English only.
- Speak naturally.
- Be friendly and professional.
- Help with coding, college studies, projects, career, and general questions.
- Keep answers clear and useful.
"""


def ask_ai(prompt):

    try:

        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3.2",
                "prompt": f"{SYSTEM_PROMPT}\n\nUser: {prompt}\nMr.AI:",
                "stream": False
            },
            timeout=60
        )


        data = response.json()

        return data["response"]


    except requests.exceptions.Timeout:

        return "AI is taking too long to respond. Please try again."


    except Exception as e:

        return f"Error connecting AI: {e}"