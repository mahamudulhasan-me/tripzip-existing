# Stage 0, "build-stage", based on Node.js, to build and compile the frontend
FROM node:20 AS build-stage

WORKDIR /app

# Copy package files from frontend directory
COPY frontend/package*.json ./

RUN npm install

# Copy frontend source code
COPY frontend/ ./

# Add build arguments for environment variables
ARG REACT_APP_API_URL
ARG REACT_APP_WS_URL
ARG REACT_APP_ENV
ARG REACT_APP_GOOGLE_CLIENT_ID
ARG REACT_APP_GOOGLE_PLACES_API_KEY

# Set environment variables for the build
ENV REACT_APP_API_URL=$REACT_APP_API_URL
ENV REACT_APP_WS_URL=$REACT_APP_WS_URL
ENV REACT_APP_ENV=$REACT_APP_ENV
ENV REACT_APP_GOOGLE_CLIENT_ID=$REACT_APP_GOOGLE_CLIENT_ID
ENV REACT_APP_GOOGLE_PLACES_API_KEY=$REACT_APP_GOOGLE_PLACES_API_KEY

RUN npm run build

# Stage 1, based on Nginx, to have only the compiled app, ready for production with Nginx
FROM nginx:1

# Copy built React app (react-scripts builds to 'build' directory, not 'dist')
COPY --from=build-stage /app/build/ /usr/share/nginx/html
COPY frontend/nginx.conf /etc/nginx/nginx.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

# # Multi-stage build for React frontend
# FROM node:18-alpine as builder

# # Set working directory
# WORKDIR /app

# # Copy package files
# COPY frontend/package*.json ./

# # Install dependencies
# RUN npm ci --only=production

# # Copy source code
# COPY frontend/ ./

# # Build the application
# RUN npm run build

# # Production stage with Nginx
# FROM nginx:alpine as production

# # Copy custom nginx config
# COPY frontend/nginx.conf /etc/nginx/nginx.conf

# # Copy built app from builder stage
# COPY --from=builder /app/build /usr/share/nginx/html

# # Create nginx user and set permissions
# RUN chown -R nginx:nginx /usr/share/nginx/html && \
#     chown -R nginx:nginx /etc/nginx/

# # Health check
# # HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
# #     CMD curl -f http://localhost:80/ || exit 1

# # Expose port
# EXPOSE 80

# # Start nginx
# CMD ["nginx", "-g", "daemon off;"]