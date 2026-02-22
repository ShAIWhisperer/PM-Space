#!/bin/bash

# Development mode
if [ "$1" = "dev" ]; then
    echo "Starting in development mode on port 3161..."
    PORT=3161 npm start

# Production mode
elif [ "$1" = "prod" ]; then
    echo "Building and starting in production mode on port 3161..."
    npm run build
    PORT=3161 npm run serve

else
    echo "Please specify 'dev' or 'prod' as an argument"
    exit 1
fi 