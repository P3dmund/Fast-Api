# Use an official Python runtime as the base image
FROM python:3.9-slim

# Set the working directory inside the container
WORKDIR /app

# Install dependencies
RUN pip install --upgrade pip

# Copy the requirements file into the container and install Python dependencies
COPY requirements.txt /app/
RUN pip install -r requirements.txt

# Copy the entire FastAPI app code into the container
COPY . /app/

# Expose the port that the FastAPI app will run on
EXPOSE 8000

# Command to run FastAPI with Uvicorn
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]

