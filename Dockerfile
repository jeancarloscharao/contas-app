FROM node:22-bullseye

# Set environment variables
ENV NG_CLI_ANALYTICS=false

WORKDIR /app

# Install Ionic CLI globally
RUN npm install -g @ionic/cli

# Expose Ionic port
EXPOSE 8100

# Start the application using ionic serve for better Docker handling
CMD ["ionic", "serve", "--host", "0.0.0.0", "--port", "8100", "--external", "--no-open"]
