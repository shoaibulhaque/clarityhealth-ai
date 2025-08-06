# backend/test_env.py
import os
from dotenv import load_dotenv

print("--- Starting Environment Test ---")

# This loads the .env file from the current directory
# It returns True if it found a .env file, and False if it didn't.
found_dotenv = load_dotenv()
print(f"Did we find and load a .env file? -> {found_dotenv}")

# Now, let's try to get the variable from the loaded environment
api_key = os.getenv("HUGGINGFACEHUB_API_TOKEN")

print(f"The value for HUGGINGFACEHUB_API_TOKEN is: -> '{api_key}'")

print("\n--- Analysis ---")
if api_key:
    print("✅ SUCCESS: The API key was found and loaded correctly!")
    print("This means your .env file is set up properly.")
    print("The issue might be related to how the application server runs.")
else:
    print("❌ FAILURE: The API key was NOT found.")
    print("This means the problem is with your .env file.")
    print("Please double-check the following:")
    print("1. The file is named EXACTLY `.env` (with the dot at the beginning).")
    print("2. The file is in the `backend/` directory, the same place as this script.")
    print(
        "3. The variable inside the file is named EXACTLY `HUGGINGFACEHUB_API_TOKEN`."
    )

print("--- Test Complete ---")
