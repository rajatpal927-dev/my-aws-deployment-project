# ---- Base Stage ----
# Use an official Node.js runtime as a parent image
FROM node:18-alpine AS base

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# ---- Dependencies Stage ----
# Install app dependencies
FROM base AS dependencies
RUN npm install

# ---- Release Stage ----
# Create a new, smaller image for the final product
FROM base AS release

# Copy dependencies from the 'dependencies' stage
COPY --from=dependencies /app/node_modules ./node_modules

# Copy the rest of the application code
COPY . .

# Make port 3000 available
EXPOSE 3000

# Define the command to run the app
CMD ["npm", "start"]