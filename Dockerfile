# Use Node.js 20 LTS
FROM node:20

# Set working directory
WORKDIR /app

# Install system dependencies for Cypress
RUN apt-get update && apt-get install -y \
    xvfb \
    libgtk-3-0 \
    libnotify-dev \
    libgconf-2-4 \
    libnss3 \
    libxss1 \
    libasound2 \
    libxtst6 \
    xauth \
    google-chrome-stable \
    libcurl4 \
    libgbm1 \
    libxrandr2 \
    libxrender1 \
    libxkbcommon0 \
    && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy Cypress config and test files
COPY cypress.config.js ./
COPY cypress ./cypress

# Set environment variables for Cypress
ENV CYPRESS_BASE_URL=https://www.airbtent.com
ENV CYPRESS_VIDEO=false
ENV DISPLAY=:99

# Run Xvfb in background and start tests
CMD ["sh", "-c", "Xvfb :99 -screen 0 1280x720x24 & sleep 5 && npx cypress run"]
