"""Utility functions for cipher operations"""

def validate_message(message):
    """
    Validate that a message meets requirements.
    Args:
        message (str): The message to validate
    Returns:
        bool: True if valid, False otherwise
    """
    if not message:
        return False
    if len(message) > 160:
        return False
    return True
