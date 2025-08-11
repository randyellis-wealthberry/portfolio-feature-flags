#!/bin/bash

# Portfolio Feature Flags Deployment Script
# Usage: ./scripts/deploy.sh [environment] [flags...]
# Example: ./scripts/deploy.sh preview experimentalAnimations=true newsletterEnabled=false

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Default environment
ENVIRONMENT=${1:-preview}

echo -e "${GREEN}🚀 Deploying with feature flags${NC}"
echo -e "${YELLOW}Environment: $ENVIRONMENT${NC}"

# Build the Vercel command
VERCEL_CMD="vercel"

# Add production flag if needed
if [ "$ENVIRONMENT" = "production" ] || [ "$ENVIRONMENT" = "prod" ]; then
    VERCEL_CMD="$VERCEL_CMD --prod"
    echo -e "${RED}⚠️  Production deployment - flags will affect all users${NC}"
fi

# Process feature flags (all arguments after the first)
shift # Remove environment from arguments
for flag in "$@"; do
    if [[ $flag == *"="* ]]; then
        # Split flag=value
        IFS='=' read -r key value <<< "$flag"
        # Convert to uppercase environment variable format
        ENV_VAR="NEXT_PUBLIC_${key^^}"
        # Replace camelCase with SNAKE_CASE
        ENV_VAR=$(echo "$ENV_VAR" | sed 's/\([a-z]\)\([A-Z]\)/\1_\2/g' | tr '[:lower:]' '[:upper:]')
        
        VERCEL_CMD="$VERCEL_CMD --build-env $ENV_VAR=$value"
        echo -e "Flag: ${GREEN}$key${NC} = ${YELLOW}$value${NC}"
    fi
done

echo -e "\n${YELLOW}Running command:${NC}"
echo "$VERCEL_CMD"

# Execute the deployment
eval $VERCEL_CMD

echo -e "\n${GREEN}✅ Deployment complete!${NC}"