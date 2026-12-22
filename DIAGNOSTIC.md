# Diagnostic Report

## Identified issue

The insurance API may return invalid price values.

## Cause

External API responses are not always reliable.

## Solution

Validate insurance data before creating an Insurance object.

## Verification

Unit tests were implemented using Vitest to verify invalid API responses.

## Result

The system rejects insurance policies with invalid prices.